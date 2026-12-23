package com.careercompass.controller;

import com.careercompass.dto.ChatRequest;
import com.careercompass.dto.ChatResponse;
import com.careercompass.service.ChatService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/chat")
public class ChatController {
    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }

    @PostMapping
    public ChatResponse chat(@Valid @RequestBody ChatRequest request) {
        return new ChatResponse(chatService.reply(request.getMessage()), "demo-rule-based");
    }
}
