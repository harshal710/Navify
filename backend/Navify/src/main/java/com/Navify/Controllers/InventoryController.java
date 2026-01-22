package com.Navify.Controllers;

import com.Navify.Dto.InventoryDto;
import com.Navify.Services.InventoryService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin
@RequestMapping(path = "/inventory")
public class InventoryController {

    private final InventoryService inventoryService;


    public InventoryController(InventoryService inventoryService) {
        this.inventoryService = inventoryService;
    }

    @PostMapping("/addInventory/{mallName}")
    public ResponseEntity<List<InventoryDto>> addInventory(@RequestBody List<InventoryDto> inventoryList , @PathVariable String mallName){
        System.out.println(inventoryList);
        List<InventoryDto> createdInventory = inventoryService.addInventoryToMall(mallName,inventoryList);
        return new ResponseEntity<>(createdInventory, HttpStatus.CREATED);
    }

//    @GetMapping("/getInventory")
//    public ResponseEntity<List<InventoryDto>> getAllInventory(){
//        return ResponseEntity.ok(inventoryService.());
//    }
}
