package com.Navify.Dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class ShoppingListDto {
    private String email;
    private String location;
    private List<String> productNames;
}
