package com.wardrobe.controller;

import com.wardrobe.dto.request.InventoryRequest;
import com.wardrobe.dto.request.QuantityRequest;
import com.wardrobe.dto.request.StatusRequest;
import com.wardrobe.dto.response.InventoryResponse;
import com.wardrobe.service.InventoryService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/inventory")
@RequiredArgsConstructor
public class InventoryController {

    private final InventoryService inventoryService;

    @GetMapping
    public ResponseEntity<List<InventoryResponse>> getAll() {
        return ResponseEntity.ok(inventoryService.getAll());
    }

    @GetMapping("/{id}")
    public ResponseEntity<InventoryResponse> getById(@PathVariable Long id) {
        return ResponseEntity.ok(inventoryService.getById(id));
    }

    @PostMapping
    public ResponseEntity<InventoryResponse> create(@Valid @RequestBody InventoryRequest request) {
        return ResponseEntity.ok(inventoryService.create(request));
    }

    // 수량 변경: delta 방식 (예: +10, -5)
    @PatchMapping("/{id}/quantity")
    public ResponseEntity<InventoryResponse> updateQuantity(
            @PathVariable Long id,
            @Valid @RequestBody QuantityRequest request) {
        return ResponseEntity.ok(inventoryService.updateQuantity(id, request));
    }

    // 상태 변경
    @PatchMapping("/{id}/status")
    public ResponseEntity<InventoryResponse> updateStatus(
            @PathVariable Long id,
            @Valid @RequestBody StatusRequest request) {
        return ResponseEntity.ok(inventoryService.updateStatus(id, request));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        inventoryService.delete(id);
        return ResponseEntity.noContent().build();
    }
}
