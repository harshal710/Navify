package com.Navify.Dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.Map;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class MallComparisonDto {
    private String mallName;
    private String mallAddress;
    private double totalPrice;
    private Map<String, Double> itemPrices;
}
