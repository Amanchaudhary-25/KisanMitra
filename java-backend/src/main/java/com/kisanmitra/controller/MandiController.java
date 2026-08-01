package com.kisanmitra.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.kisanmitra.dto.MandiRequest;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Slf4j
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class MandiController {

    @Value("${gemini.api.key:}")
    private String geminiApiKey;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @PostMapping("/mandi-prices")
    public ResponseEntity<List<Map<String, String>>> getMandiPrices(@RequestBody MandiRequest request) {
        String district = request.getDistrict() != null ? request.getDistrict() : "Meerut";
        String state = request.getState() != null ? request.getState() : "Uttar Pradesh";
        String location = district + ", " + state;

        if (geminiApiKey == null || geminiApiKey.trim().isEmpty()) {
            return ResponseEntity.ok(getFallbackMandiPrices(location));
        }

        try {
            String prompt = String.format(
                "Find the absolute latest real-time mandi prices (market rates per quintal) of Wheat, Paddy, Mustard, and Potato in or near %s, India. " +
                "Only return a JSON array of objects representing the crops, with exactly this format: " +
                "[\n" +
                "  {\"crop\": \"Wheat\", \"price\": \"₹2,250\"},\n" +
                "  {\"crop\": \"Paddy\", \"price\": \"₹2,183\"},\n" +
                "  {\"crop\": \"Mustard\", \"price\": \"₹5,650\"},\n" +
                "  {\"crop\": \"Potato\", \"price\": \"₹1,450\"}\n" +
                "]\n" +
                "Use real current rates for %s fetched from search. If not found in search, make your best realistic estimate of today's price for %s, but try to use real live data. Return ONLY the valid JSON array, no markdown formatting, no codeblocks.",
                location, location, location
            );

            // Construct Gemini payload with Google Search Tool Enabled
            ObjectNode rootNode = objectMapper.createObjectNode();
            
            // Contents
            ArrayNode contentsArray = rootNode.putArray("contents");
            ObjectNode messageNode = contentsArray.addObject();
            ArrayNode partsArray = messageNode.putArray("parts");
            partsArray.addObject().put("text", prompt);

            // Tools (Google Search Grounding)
            ArrayNode toolsArray = rootNode.putArray("tools");
            ObjectNode toolNode = toolsArray.addObject();
            toolNode.putObject("googleSearch");

            // Generation Config
            ObjectNode genConfig = rootNode.putObject("generationConfig");
            genConfig.put("responseMimeType", "application/json");

            String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + geminiApiKey;
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("User-Agent", "aistudio-build");

            HttpEntity<String> httpEntity = new HttpEntity<>(objectMapper.writeValueAsString(rootNode), headers);
            ResponseEntity<String> responseEntity = restTemplate.exchange(url, HttpMethod.POST, httpEntity, String.class);

            if (responseEntity.getStatusCode() == HttpStatus.OK && responseEntity.getBody() != null) {
                JsonNode resJson = objectMapper.readTree(responseEntity.getBody());
                String rawText = resJson.path("candidates")
                        .path(0)
                        .path("content")
                        .path("parts")
                        .path(0)
                        .path("text")
                        .asText();

                if (rawText != null && !rawText.trim().isEmpty()) {
                    String cleanedJson = rawText.trim();
                    if (cleanedJson.startsWith("```json")) {
                        cleanedJson = cleanedJson.substring(7);
                    } else if (cleanedJson.startsWith("```")) {
                        cleanedJson = cleanedJson.substring(3);
                    }
                    if (cleanedJson.endsWith("```")) {
                        cleanedJson = cleanedJson.substring(0, cleanedJson.length() - 3);
                    }
                    cleanedJson = cleanedJson.trim();

                    // Parse JSON into list of maps
                    List<Map<String, String>> resultList = objectMapper.readValue(cleanedJson, List.class);
                    if (resultList != null && !resultList.isEmpty()) {
                        return ResponseEntity.ok(resultList);
                    }
                }
            }

        } catch (Exception e) {
            log.error("Error retrieving live Mandi rates through Gemini:", e);
        }

        // Return solid local rate estimations if call fails
        return ResponseEntity.ok(getFallbackMandiPrices(location));
    }

    private List<Map<String, String>> getFallbackMandiPrices(String location) {
        List<Map<String, String>> fallback = new ArrayList<>();
        
        Map<String, String> wheat = new HashMap<>();
        wheat.put("crop", "Wheat (गेहूं)");
        wheat.put("price", "₹2,275");
        
        Map<String, String> paddy = new HashMap<>();
        paddy.put("crop", "Paddy (धान)");
        paddy.put("price", "₹2,183");
        
        Map<String, String> mustard = new HashMap<>();
        mustard.put("crop", "Mustard (सरसों)");
        mustard.put("price", "₹5,650");
        
        Map<String, String> potato = new HashMap<>();
        potato.put("crop", "Potato (आलू)");
        potato.put("price", "₹1,450");
        
        fallback.add(wheat);
        fallback.add(paddy);
        fallback.add(mustard);
        fallback.add(potato);
        
        return fallback;
    }
}
