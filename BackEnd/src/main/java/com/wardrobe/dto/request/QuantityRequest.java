package com.wardrobe.dto.request;

import jakarta.validation.constraints.NotNull;
import lombok.Getter;

@Getter
public class QuantityRequest {

    @NotNull
    private Integer quantity; // 변경할 수량 (음수 가능 - 감소)
}
