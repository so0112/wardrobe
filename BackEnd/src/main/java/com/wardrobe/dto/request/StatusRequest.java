package com.wardrobe.dto.request;

import com.wardrobe.entity.InventoryStatus;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
public class StatusRequest {

    @NotNull
    private InventoryStatus status;
}
