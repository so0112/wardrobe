package com.wardrobe.dto.response;

import com.wardrobe.entity.Outfit;
import lombok.Builder;
import lombok.Getter;

import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Getter
@Builder
public class OutfitResponse {
    private Long id;
    private Integer outfitNumber;
    private String name;
    private List<ClothingItemResponse> clothingItems;
    private LocalDateTime createdAt;

    public static OutfitResponse from(Outfit outfit) {
        return OutfitResponse.builder()
                .id(outfit.getId())
                .outfitNumber(outfit.getOutfitNumber())
                .name(outfit.getName())
                .clothingItems(outfit.getClothingItems().stream()
                        .map(ClothingItemResponse::from)
                        .collect(Collectors.toList()))
                .createdAt(outfit.getCreatedAt())
                .build();
    }
}
