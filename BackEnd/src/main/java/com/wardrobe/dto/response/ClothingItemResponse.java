package com.wardrobe.dto.response;

import com.wardrobe.entity.ClothingItem;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;

@Getter
@Builder
public class ClothingItemResponse {
    private Long id;
    private String name;
    private String category;
    private String color;
    private String brand;
    private String size;
    private String imageUrl;
    private String notes;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;

    public static ClothingItemResponse from(ClothingItem item) {
        return ClothingItemResponse.builder()
                .id(item.getId())
                .name(item.getName())
                .category(item.getCategory())
                .color(item.getColor())
                .brand(item.getBrand())
                .size(item.getSize())
                .imageUrl(item.getImageUrl())
                .notes(item.getNotes())
                .createdAt(item.getCreatedAt())
                .updatedAt(item.getUpdatedAt())
                .build();
    }
}
