package com.Navify.Services;

import com.Navify.Dto.ShoppingListDto;
import com.Navify.Dto.MallComparisonDto;

import java.util.List;

public interface ShoppingListService {
    ShoppingListDto addShoppingList(ShoppingListDto shoppingListDto);
    List<MallComparisonDto> getBestMallsForShopping(String userEmail);
}
