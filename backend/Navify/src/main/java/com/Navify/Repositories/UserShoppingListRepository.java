package com.Navify.Repositories;

import com.Navify.Entity.UserShoppingListEntity;
import org.springframework.data.mongodb.repository.MongoRepository;
import java.util.List;

public interface UserShoppingListRepository extends MongoRepository<UserShoppingListEntity, String> {
    // Changed from findByUserId to findByEmail to match the entity field
    List<UserShoppingListEntity> findByEmail(String email);
}