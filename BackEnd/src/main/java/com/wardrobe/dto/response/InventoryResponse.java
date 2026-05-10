package com.wardrobe.dto.response;

import com.wardrobe.entity.InventoryItem;
import com.wardrobe.entity.InventoryStatus;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
public class InventoryResponse {

    private final Long id;
    private final String name;
    private final String code;
    private final String category;
    private final Integer quantity;
    private final InventoryStatus status;
    private final String description;
    private final LocalDateTime createdAt;
    private final LocalDateTime updatedAt;

    public InventoryResponse(InventoryItem item) {
        this.id = item.getId();
        this.name = item.getName();
        this.code = item.getCode();
        this.category = item.getCategory();
        this.quantity = item.getQuantity();
        this.status = item.getStatus();
        this.description = item.getDescription();
        this.createdAt = item.getCreatedAt();
        this.updatedAt = item.getUpdatedAt();
    }
}
