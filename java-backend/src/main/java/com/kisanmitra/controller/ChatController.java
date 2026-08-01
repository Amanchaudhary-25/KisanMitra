package com.kisanmitra.controller;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.fasterxml.jackson.databind.node.ArrayNode;
import com.fasterxml.jackson.databind.node.ObjectNode;
import com.kisanmitra.dto.ChatMessage;
import com.kisanmitra.dto.ChatRequest;
import com.kisanmitra.dto.ChatResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;

@Slf4j
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class ChatController {

    @Value("${gemini.api.key:}")
    private String geminiApiKey;

    private final RestTemplate restTemplate = new RestTemplate();
    private final ObjectMapper objectMapper = new ObjectMapper();

    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(@RequestBody ChatRequest request) {
        try {
            String systemInstructionText = String.format(
                "You are \"KisanMitra AI Sahayak\" (Farmer's Friend AI Assistant), a highly compassionate, humble, and expert agricultural advisor on the KisanMitra platform.\n" +
                "Your main job is to help Indian farmers find local labor, machinery, veterinary doctors, cattle, or answer general agricultural queries (sowing, irrigation, pest control, weather advice, government schemes).\n\n" +
                "IMPORTANT CONSTRAINTS:\n" +
                "1. Speak in a friendly, warm, and humble tone suited for Indian farmers (using terms like 'Namaste', 'Kisan Bhai', etc.).\n" +
                "2. You must respond in the same language as the user's message or the specified userLanguage (%s). If they speak in Hindi, respond in Hindi. If Punjabi, respond in Punjabi, and so on.\n" +
                "3. Keep your advice practical, easy to understand, and focused on low-cost, effective solutions.\n" +
                "4. Here is the real-time live data currently registered on our platform:\n" +
                "   - FARM MACHINERY & LABOR SERVICES: %s\n" +
                "   - CATTLE MANDI (BUY/SELL): %s\n" +
                "   - VETERINARY ANIMAL DOCTORS: %s\n\n" +
                "Use this EXACT information to tell users who is providing a service or doctor/cattle near them. If someone asks for a service, doctor, or cattle and you find a match in the data above, tell them the provider's name and contact phone number. Note that there are no standard rates shown on the app, and they must call the provider to discuss/fix timing and charges themselves.\n" +
                "5. If there are NO entries in a category (the list is empty), you MUST tell the user honestly that no one is registered for that service on the platform yet, and encourage them or their neighbors to register and add their services! Do not make up fake listings if the arrays are empty.\n" +
                "6. Keep your answers concise, structured (using simple bullet points), and easy to read. Avoid complex jargon.",
                request.getUserLanguage() != null ? request.getUserLanguage() : "English",
                request.getListings() != null ? request.getListings().toString() : "[]",
                request.getCattleListings() != null ? request.getCattleListings().toString() : "[]",
                request.getDoctors() != null ? request.getDoctors().toString() : "[]"
            );

            if (geminiApiKey == null || geminiApiKey.trim().isEmpty()) {
                log.warn("Gemini API key is empty. Providing helpful local farm fallback.");
                return ResponseEntity.ok(new ChatResponse(getFallbackResponse(request)));
            }

            // Construct Gemini request body
            ObjectNode rootNode = objectMapper.createObjectNode();
            
            // Contents
            ArrayNode contentsArray = rootNode.putArray("contents");
            for (ChatMessage msg : request.getMessages()) {
                ObjectNode messageNode = contentsArray.addObject();
                messageNode.put("role", "assistant".equalsIgnoreCase(msg.getRole()) ? "model" : "user");
                ArrayNode partsArray = messageNode.putArray("parts");
                partsArray.addObject().put("text", msg.getContent());
            }

            // System Instruction
            ObjectNode sysInstructionNode = rootNode.putObject("systemInstruction");
            ArrayNode sysParts = sysInstructionNode.putArray("parts");
            sysParts.addObject().put("text", systemInstructionText);

            // Generation Config
            ObjectNode genConfig = rootNode.putObject("generationConfig");
            genConfig.put("temperature", 0.7);

            // Post to Gemini Endpoint
            String url = "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + geminiApiKey;
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            headers.set("User-Agent", "aistudio-build");

            HttpEntity<String> httpEntity = new HttpEntity<>(objectMapper.writeValueAsString(rootNode), headers);
            ResponseEntity<String> responseEntity = restTemplate.exchange(url, HttpMethod.POST, httpEntity, String.class);

            if (responseEntity.getStatusCode() == HttpStatus.OK && responseEntity.getBody() != null) {
                JsonNode resJson = objectMapper.readTree(responseEntity.getBody());
                String reply = resJson.path("candidates")
                        .path(0)
                        .path("content")
                        .path("parts")
                        .path(0)
                        .path("text")
                        .asText();
                
                if (reply != null && !reply.isEmpty()) {
                    return ResponseEntity.ok(new ChatResponse(reply));
                }
            }

            return ResponseEntity.ok(new ChatResponse(getFallbackResponse(request)));

        } catch (Exception e) {
            log.error("Error calling Gemini API:", e);
            return ResponseEntity.ok(new ChatResponse(getFallbackResponse(request)));
        }
    }

    private String getFallbackResponse(ChatRequest request) {
        String lang = request.getUserLanguage() != null ? request.getUserLanguage() : "en";
        String lastMessage = "";
        if (request.getMessages() != null && !request.getMessages().isEmpty()) {
            lastMessage = request.getMessages().get(request.getMessages().size() - 1).getContent().toLowerCase();
        }

        if ("hi".equalsIgnoreCase(lang) || lastMessage.contains("मदद") || lastMessage.contains("गेहूं") || lastMessage.contains("नमस्कार")) {
            return "नमस्ते किसान भाई! 🙏 मैं आपका किसानमित्र सहायक हूँ।\n\n" +
                   "• **फसल सुरक्षा सलाह**: अभी मौसम को देखते हुए समय पर सिंचाई करें और कीटों से सुरक्षा के लिए नीम के तेल का छिड़काव करें।\n" +
                   "• **स्थानीय सेवाएं**: आप होम स्क्रीन पर ट्रैक्टर किराए पर लेने या कृषि मजदूरों से सीधे संपर्क करने के लिए कॉल बटन का उपयोग कर सकते हैं।\n" +
                   "• **मंडी भाव**: आप होम स्क्रीन पर अपने जिला क्षेत्र के अनुसार गेहूं, धान, आलू और सरसों के ताज़ा लाइव मंडी भाव देख सकते हैं।\n\n" +
                   "आप हमसे कोई भी कृषि संबंधित सवाल पूछ सकते हैं!";
        }

        return "Namaste Kisan Bhai! 🙏 I am your KisanMitra Assistant.\n\n" +
               "• **Crop Advisory**: Please ensure timely irrigation based on local weather. Use organic fertilizers or Neem oil sprays to protect from pests.\n" +
               "• **Local Machine & Labor Services**: You can directly use our dashboard to contact registered tractor and labor service providers near you.\n" +
               "• **Mandi Rates**: Real-time live prices for Wheat, Paddy, Potato, and Mustard are active on your main dashboard.\n\n" +
               "Please tell me what agricultural guidance or service details you need today!";
    }
}
