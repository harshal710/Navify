package com.Navify.Controllers;

import com.Navify.Dto.InventoryDto;
import com.Navify.Dto.MallDto;
import com.Navify.Dto.UserDto;
import com.Navify.Entity.MallEntity;
import com.Navify.Services.MallService;
import org.springframework.data.annotation.CreatedBy;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@CrossOrigin()
@RequestMapping(path = "/malls")
public class MallController {

    private final MallService mallService;

    public MallController(MallService mallService) {
        this.mallService = mallService;
    }

    @PostMapping("/addMall")
    public ResponseEntity<MallDto> addMall(@RequestBody MallDto mallDto){
        MallDto createdMall = mallService.addMall(mallDto);
        return new ResponseEntity<>(createdMall, HttpStatus.CREATED);
    }

    @GetMapping("/{mallId}")
    public ResponseEntity<MallDto> getMallById(@PathVariable String mallId){
        MallDto mallDto = mallService.getMallById(mallId);
        System.out.println(mallDto);
        return new ResponseEntity<>(mallDto,HttpStatus.FOUND);
    }

    @GetMapping("/getAllMalls")
    public ResponseEntity<List<MallDto>> getAllMall(){
        return ResponseEntity.ok(mallService.getMalls());
    }

    @PostMapping("/addInventory/{mallName}")
    public ResponseEntity<List<InventoryDto>> addInventory(@RequestBody List<InventoryDto> inventoryDto , @PathVariable String mallName){
        List<InventoryDto> createdInventory = mallService.addInventory(inventoryDto);
        return new ResponseEntity<>(createdInventory, HttpStatus.CREATED);
    }

    @GetMapping("/getInventory")
    public ResponseEntity<List<InventoryDto>> getAllInventory(){
        return ResponseEntity.ok(mallService.getInventory());
    }

    @PostMapping("/getByEmail/{email}")
    public ResponseEntity<MallDto> getMallByEmail(@PathVariable String email){
        return new ResponseEntity<>(mallService.getMallByEmail(email),HttpStatus.CREATED);
    }

        @PostMapping("/getByName/{name}")
    public ResponseEntity<MallDto> getMallByName(@PathVariable String name){
        return new ResponseEntity<>(mallService.getMallByName(name),HttpStatus.CREATED);
    }

    @PostMapping("/getInventoryByEmail/{email}")
    public ResponseEntity<List<InventoryDto>> getInventoryByEmail(@PathVariable String email){
        return new ResponseEntity<>(mallService.getInventoryByEmail(email),HttpStatus.FOUND);
    }
}


