package com.Navify.Dto;

import com.Navify.Entity.MallEntity;
import com.fasterxml.jackson.annotation.JsonIgnore;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class InventoryDto {
    private String inventoryId;

    @JsonIgnore
    private MallEntity mall;

    private String productName;

    private Double price;

    private Long quantity;
}
