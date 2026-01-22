package com.Navify.Repositories;

import com.Navify.Entity.UserEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface UserRepository extends MongoRepository<UserEntity,String> {
    public boolean existsByEmail(String email);
}
