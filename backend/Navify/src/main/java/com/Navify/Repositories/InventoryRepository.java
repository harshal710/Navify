package com.Navify.Repositories;

import com.Navify.Entity.InventoryEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

import java.util.List;

public interface InventoryRepository extends MongoRepository<InventoryEntity,String>
{

    List<InventoryEntity> findByEmail(String email);

}
