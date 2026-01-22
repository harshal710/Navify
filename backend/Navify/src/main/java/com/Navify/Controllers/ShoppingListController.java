package com.Navify.Controllers;

import com.Navify.Dto.ShoppingListDto;
import com.Navify.Dto.MallComparisonDto;
import com.Navify.Services.ShoppingListService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/shopping-list")
public class ShoppingListController {

    private final ShoppingListService shoppingListService;

    public ShoppingListController(ShoppingListService shoppingListService) {
        this.shoppingListService = shoppingListService;
    }

    @PostMapping("/add")
    public ResponseEntity<ShoppingListDto> addShoppingList(@RequestBody ShoppingListDto shoppingListDto) {
        return ResponseEntity.ok(shoppingListService.addShoppingList(shoppingListDto));
    }

    @GetMapping("/compare/{userEmail}")
    public ResponseEntity<List<MallComparisonDto>> getBestMalls(@PathVariable String userEmail) {
        return ResponseEntity.ok(shoppingListService.getBestMallsForShopping(userEmail));
    }
}
