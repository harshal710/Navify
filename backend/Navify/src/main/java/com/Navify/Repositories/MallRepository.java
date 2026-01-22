package com.Navify.Repositories;

import com.Navify.Entity.MallEntity;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface MallRepository extends MongoRepository<MallEntity,String> {
    public boolean existsByMallName(String mallName);

    public boolean existsByEmail(String email);

    public MallEntity findByMallName(String mallName);

    public MallEntity findMallByEmail(String email);
}