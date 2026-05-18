package com.wardrobe.dto.request;

import jakarta.validation.constraints.NotEmpty;
import lombok.Getter;

import java.util.List;

@Getter
public class OutfitRequest {

    @NotEmpty(message = "최소 한 개의 의류를 선택해주세요.")
    private List<Long> clothingItemIds;
}
