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
@Document(collection = "shopping_lists")
public class UserShoppingListEntity {

    @Id
    private String email;
    private String location;
    private List<String> productNames; // List of items user wants to purchase
}
