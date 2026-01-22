package com.Navify.Services;

import com.Navify.Dto.InventoryDto;

import java.util.List;

public interface InventoryService {

    public List<InventoryDto> addInventoryToMall(String mallName, List<InventoryDto> inventoryList);
}
