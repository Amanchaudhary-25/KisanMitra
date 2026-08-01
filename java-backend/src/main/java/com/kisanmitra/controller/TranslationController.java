package com.kisanmitra.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.kisanmitra.dto.TranslationRequest;
import com.kisanmitra.dto.TranslationResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

@Slf4j
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class TranslationController {

    @Value("${gemini.api.key:}")
    private String geminiApiKey;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @PostMapping("/translate")
    public ResponseEntity<TranslationResponse> translate(@RequestBody TranslationRequest request) {
        String text = request.getText();
        String targetLanguage = request.getTargetLanguage();

        if (text == null || text.trim().isEmpty() || targetLanguage == null || targetLanguage.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(new TranslationResponse("Invalid input parameters"));
        }

        if (geminiApiKey == null || geminiApiKey.trim().isEmpty()) {
            log.warn("Gemini Key is missing, returning input text directly.");
            return ResponseEntity.ok(new TranslationResponse(text));
        }

        try {
            String systemInstruction = String.format(
                "You are an expert translator specializing in Indian languages (Hindi, Punjabi, Marathi, Telugu, Tamil, Bengali, Gujarati, Kannada, Malayalam).\n" +
                "Translate the provided text into the target language: %s.\n" +
                "Provide ONLY the exact translation of the input text. Do not add any conversational filler, notes, or explanations. Preserve the original meaning and rustic terminology used by farmers (e.g. 'threshing', 'sowing', 'trolley').",
                targetLanguage
            );

            // Construct Gemini request body
            ObjectNode rootNode = objectMapper.createObjectNode();
            
            // Contents
            ArrayNode contentsArray = rootNode.putArray("contents");
            ObjectNode messageNode = contentsArray.addObject();
            ArrayNode partsArray = messageNode.putArray("parts");
            partsArray.addObject().put("text", "Translate this: \"" + text + "\"");

            // System Instruction
            ObjectNode sysInstructionNode = rootNode.putObject("systemInstruction");
            ArrayNode sysParts = sysInstructionNode.putArray("parts");
            sysParts.addObject().put("text", systemInstruction);

            // Generation Config
            ObjectNode genConfig = rootNode.putObject("generationConfig");
            genConfig.put("temperature", 0.2);

            // Post to Gemini Endpoint
            String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + geminiApiKey;
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("User-Agent", "aistudio-build");

            HttpEntity<String> httpEntity = new HttpEntity<>(objectMapper.writeValueAsString(rootNode), headers);
            ResponseEntity<String> responseEntity = restTemplate.exchange(url, HttpMethod.POST, httpEntity, String.class);

            if (responseEntity.getStatusCode() == HttpStatus.OK && responseEntity.getBody() != null) {
                JsonNode resJson = objectMapper.readTree(responseEntity.getBody());
                String translatedText = resJson.path("candidates")
                        .path(0)
                        .path("content")
                        .path("parts")
                        .path(0)
                        .path("text")
                        .asText();
                
                if (translatedText != null && !translatedText.trim().isEmpty()) {
                    return ResponseEntity.ok(new TranslationResponse(translatedText.trim()));
                }
            }

        } catch (Exception e) {
            log.error("Error executing Gemini translation:", e);
        }

        return ResponseEntity.ok(new TranslationResponse(text));
    }
}
