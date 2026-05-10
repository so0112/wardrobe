package com.wardrobe.service;

import com.wardrobe.dto.request.InventoryRequest;
import com.wardrobe.dto.request.QuantityRequest;
import com.wardrobe.dto.request.StatusRequest;
import com.wardrobe.dto.response.InventoryResponse;
import com.wardrobe.entity.InventoryItem;
import com.wardrobe.repository.InventoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class InventoryService {

    private final InventoryRepository inventoryRepository;

    public List<InventoryResponse> getAll() {
        return inventoryRepository.findAll().stream()
                .map(InventoryResponse::new)
                .toList();
    }

    public InventoryResponse getById(Long id) {
        return new InventoryResponse(findOrThrow(id));
    }

    @Transactional
    public InventoryResponse create(InventoryRequest request) {
        if (inventoryRepository.existsByCode(request.getCode())) {
            throw new IllegalArgumentException("이미 존재하는 품목코드입니다: " + request.getCode());
        }
        InventoryItem item = new InventoryItem();
        item.setName(request.getName());
        item.setCode(request.getCode());
        item.setCategory(request.getCategory());
        item.setQuantity(request.getQuantity());
        item.setStatus(request.getStatus());
        item.setDescription(request.getDescription());
        return new InventoryResponse(inventoryRepository.save(item));
    }

    @Transactional
    public InventoryResponse updateQuantity(Long id, QuantityRequest request) {
        InventoryItem item = findOrThrow(id);
        int newQty = item.getQuantity() + request.getQuantity();
        if (newQty < 0) {
            throw new IllegalArgumentException("수량은 0 미만이 될 수 없습니다.");
        }
        item.setQuantity(newQty);
        return new InventoryResponse(inventoryRepository.save(item));
    }

    @Transactional
    public InventoryResponse updateStatus(Long id, StatusRequest request) {
        InventoryItem item = findOrThrow(id);
        item.setStatus(request.getStatus());
        return new InventoryResponse(inventoryRepository.save(item));
    }

    @Transactional
    public void delete(Long id) {
        inventoryRepository.delete(findOrThrow(id));
    }

    private InventoryItem findOrThrow(Long id) {
        return inventoryRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("재고 항목을 찾을 수 없습니다: " + id));
    }
}
