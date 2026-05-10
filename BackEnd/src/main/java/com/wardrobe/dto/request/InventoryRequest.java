package com.wardrobe.dto.request;

import com.wardrobe.entity.InventoryStatus;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
public class InventoryRequest {

    @NotBlank
    private String name;

    @NotBlank
    private String code;

    private String category;

    @NotNull
    @Min(0)
    private Integer quantity;

    private InventoryStatus status = InventoryStatus.NORMAL;

    private String description;
}
