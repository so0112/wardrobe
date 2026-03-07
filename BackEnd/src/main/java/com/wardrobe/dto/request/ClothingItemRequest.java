package com.wardrobe.dto.request;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ClothingItemRequest {

    @NotBlank(message = "옷 이름을 입력해주세요.")
    private String name;

    private String category; // 상의, 하의, 아우터, 신발, 액세서리

    private String color;

    private String brand;

    private String size;

    private String imageUrl;

    private String notes;
}
