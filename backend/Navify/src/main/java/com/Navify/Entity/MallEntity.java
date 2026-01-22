package com.Navify.Entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

import java.util.List;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Document(collection = "Malls")
public class MallEntity {

    @Id
    private String email;

    private String password;

    private String mallName;

    private String mallAddress;

    private String mallOwner;

    private String location;

    private Boolean isApproved;

    private List<InventoryEntity> inventory;
}
