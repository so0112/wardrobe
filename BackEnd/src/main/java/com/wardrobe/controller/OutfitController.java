package com.wardrobe.controller;

import com.wardrobe.dto.request.OutfitRequest;
import com.wardrobe.dto.response.OutfitResponse;
import com.wardrobe.service.OutfitService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/outfits")
@RequiredArgsConstructor
@Tag(name = "Outfit", description = "착장 관리 API")
@SecurityRequirement(name = "bearerAuth")
public class OutfitController {

    private final OutfitService outfitService;

    @GetMapping
    @Operation(summary = "착장 목록 조회")
    public ResponseEntity<List<OutfitResponse>> getOutfits(
            @AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(outfitService.getOutfits(userDetails.getUsername()));
    }

    @PostMapping
    @Operation(summary = "착장 생성 (의류 묶기)")
    public ResponseEntity<OutfitResponse> createOutfit(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody OutfitRequest request) {
        return ResponseEntity.ok(outfitService.createOutfit(userDetails.getUsername(), request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "착장 삭제")
    public ResponseEntity<Void> deleteOutfit(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        outfitService.deleteOutfit(userDetails.getUsername(), id);
        return ResponseEntity.noContent().build();
    }
}
