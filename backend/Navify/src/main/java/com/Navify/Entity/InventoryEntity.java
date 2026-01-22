package com.Navify.Entity;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;
import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;

@AllArgsConstructor
@NoArgsConstructor
@Data
@Document(collection = "inventory")
public class InventoryEntity {
    @Id
    private String inventoryId;

    private String Email;

    private String productName;

    private Double price;

    private Long quantity;

}
