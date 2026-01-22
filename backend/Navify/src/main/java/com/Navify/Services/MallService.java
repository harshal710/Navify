package com.Navify.Services;

import com.Navify.Dto.InventoryDto;
import com.Navify.Dto.MallDto;

import java.util.List;

public interface MallService {
    public MallDto addMall(MallDto mallDto);
    public List<MallDto> getMalls();
    public MallDto getMallById(String mallId);
    public List<InventoryDto> addInventory(List<InventoryDto> inventoryDto);
    public List<InventoryDto> getInventory();
    public List<InventoryDto> getInventoryByEmail(String email);
    public MallDto getMallByEmail(String email);
    public MallDto getMallByName(String name);

}
