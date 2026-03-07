package com.wardrobe.controller;

import com.wardrobe.dto.request.ClothingItemRequest;
import com.wardrobe.dto.response.ClothingItemResponse;
import com.wardrobe.service.WardrobeService;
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
@RequestMapping("/api/wardrobe")
@RequiredArgsConstructor
@Tag(name = "Wardrobe", description = "옷장 관리 API")
@SecurityRequirement(name = "bearerAuth")
public class WardrobeController {

    private final WardrobeService wardrobeService;

    @GetMapping
    @Operation(summary = "옷 목록 조회 (카테고리 필터 가능)")
    public ResponseEntity<List<ClothingItemResponse>> getItems(
            @AuthenticationPrincipal UserDetails userDetails,
            @RequestParam(required = false) String category) {
        return ResponseEntity.ok(wardrobeService.getItems(userDetails.getUsername(), category));
    }

    @PostMapping
    @Operation(summary = "옷 추가")
    public ResponseEntity<ClothingItemResponse> addItem(
            @AuthenticationPrincipal UserDetails userDetails,
            @Valid @RequestBody ClothingItemRequest request) {
        return ResponseEntity.ok(wardrobeService.addItem(userDetails.getUsername(), request));
    }

    @PutMapping("/{id}")
    @Operation(summary = "옷 수정")
    public ResponseEntity<ClothingItemResponse> updateItem(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id,
            @Valid @RequestBody ClothingItemRequest request) {
        return ResponseEntity.ok(wardrobeService.updateItem(userDetails.getUsername(), id, request));
    }

    @DeleteMapping("/{id}")
    @Operation(summary = "옷 삭제")
    public ResponseEntity<Void> deleteItem(
            @AuthenticationPrincipal UserDetails userDetails,
            @PathVariable Long id) {
        wardrobeService.deleteItem(userDetails.getUsername(), id);
        return ResponseEntity.noContent().build();
    }
}
