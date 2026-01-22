package com.Navify.Dto;

import com.Navify.Entity.InventoryEntity;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
public class MallDto {
    
    private String email;

    private String password;

    private String mallName;

    private String mallAddress;

    private String mallOwner;

    private Boolean isApproved;

    private List<InventoryEntity> inventory;
}
