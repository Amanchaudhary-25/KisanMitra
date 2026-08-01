package com.kisanmitra.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class ChatRequest {
    private List<ChatMessage> messages;
    private String userLanguage;
    private List<Object> listings;
    private List<Object> cattleListings;
    private List<Object> doctors;
}
