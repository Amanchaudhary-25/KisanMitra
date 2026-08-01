package com.kisanmitra.controller;

import com.kisanmitra.dto.OtpRequest;
import com.kisanmitra.dto.OtpResponse;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.util.LinkedMultiValueMap;
import org.springframework.util.MultiValueMap;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.client.RestTemplate;

import java.nio.charset.StandardCharsets;
import java.util.Base64;

@Slf4j
@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "*")
public class OtpController {

    @Value("${twilio.account.sid:}")
    private String accountSid;

    @Value("${twilio.auth.token:}")
    private String authToken;

    @Value("${twilio.phone.number:}")
    private String fromNumber;

    private final RestTemplate restTemplate = new RestTemplate();

    @PostMapping("/send-otp")
    public ResponseEntity<OtpResponse> sendOtp(@RequestBody OtpRequest request) {
        String phone = request.getPhone();
        String code = request.getCode();

        if (phone == null || phone.trim().isEmpty() || code == null || code.trim().isEmpty()) {
            return ResponseEntity.badRequest().body(OtpResponse.builder()
                    .success(false)
                    .message("Phone and code are required")
                    .build());
        }

        try {
            String formattedPhone = phone.trim();
            if (formattedPhone.length() == 10) {
                formattedPhone = "+91" + formattedPhone;
            }

            if (accountSid == null || accountSid.trim().isEmpty() ||
                authToken == null || authToken.trim().isEmpty() ||
                fromNumber == null || fromNumber.trim().isEmpty()) {
                
                log.info("Twilio credentials missing. Generating high-visibility simulated SMS OTP.");
                return ResponseEntity.ok(OtpResponse.builder()
                        .success(true)
                        .simulated(true)
                        .message("💬 SMS Alert:\nKisanMitra One-Time Password is " + code + ". Verify to log in securely.")
                        .build());
            }

            // Execute actual Twilio Rest Call
            String url = "https://api.twilio.com/2010-04-01/Accounts/" + accountSid + "/Messages.json";
            
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_FORM_URLENCODED);
            
            String auth = accountSid + ":" + authToken;
            byte[] encodedAuth = Base64.getEncoder().encode(auth.getBytes(StandardCharsets.US_ASCII));
            headers.set("Authorization", "Basic " + new String(encodedAuth));

            MultiValueMap<String, String> map = new LinkedMultiValueMap<>();
            map.add("To", formattedPhone);
            map.add("From", fromNumber);
            map.add("Body", "Your KisanMitra Verification Code is " + code + ". Please do not share this OTP with anyone.");

            HttpEntity<MultiValueMap<String, String>> httpEntity = new HttpEntity<>(map, headers);
            ResponseEntity<String> response = restTemplate.postForEntity(url, httpEntity, String.class);

            if (response.getStatusCode() == HttpStatus.CREATED || response.getStatusCode() == HttpStatus.OK) {
                return ResponseEntity.ok(OtpResponse.builder()
                        .success(true)
                        .message("OTP sent successfully via Twilio")
                        .build());
            } else {
                log.error("Twilio API response not ok: {}", response.getBody());
                return ResponseEntity.ok(OtpResponse.builder()
                        .success(true)
                        .simulated(true)
                        .message("💬 SMS Alert (API Fallback):\nKisanMitra One-Time Password is " + code + ". Verify to log in securely.")
                        .build());
            }

        } catch (Exception e) {
            log.error("Error executing OTP send:", e);
            return ResponseEntity.ok(OtpResponse.builder()
                    .success(true)
                    .simulated(true)
                    .message("💬 SMS Alert (Exception Fallback):\nKisanMitra One-Time Password is " + code + ". Verify to log in securely.")
                    .build());
        }
    }
}
