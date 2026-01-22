package com.Navify.Services.Implementations;

import com.Navify.Dto.InventoryDto;
import com.Navify.Dto.MallDto;
import com.Navify.Entity.InventoryEntity;
import com.Navify.Entity.MallEntity;
import com.Navify.Exceptions.ResourceAlreadyExistsException;
import com.Navify.Exceptions.ResourceNotFoundException;
import com.Navify.Repositories.InventoryRepository;
import com.Navify.Repositories.MallRepository;
import com.Navify.Services.MallService;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.Collections;
import java.util.List;
import java.util.Optional;
import java.util.stream.Collectors;

@Service
public class MallServiceImpl implements MallService {

    private final MallRepository mallRepository;
    private final ModelMapper modelMapper;
    private final InventoryRepository inventoryRepository;

    public MallServiceImpl(MallRepository mallRepository, ModelMapper modelMapper, InventoryRepository inventoryRepository) {
        this.mallRepository = mallRepository;
        this.modelMapper = modelMapper;
        this.inventoryRepository = inventoryRepository;
    }

    @Override
    public MallDto addMall(MallDto mall) {
        if (mallRepository.existsById(mall.getEmail())) {
            throw new ResourceAlreadyExistsException("Mall with email " + mall.getEmail() + " already exists.");
        }

        mall.setIsApproved(false);
        MallEntity mallEntity = modelMapper.map(mall, MallEntity.class);
        mallRepository.save(mallEntity);
        return modelMapper.map(mallEntity, MallDto.class);
    }

    @Override
    public List<MallDto> getMalls() {
        List<MallEntity> mallEntities = mallRepository.findAll(); // Fetch all users from the database
        return mallEntities.stream()
                .map(mallEntity -> modelMapper.map(mallEntity, MallDto.class)) // Map entities to DTOs
                .collect(Collectors.toList()); // Return a list of DTOs
    }

    @Override
    public MallDto getMallById(String email) {
        Optional<MallEntity> mall = mallRepository.findById(email);

        return modelMapper.map(mall.get(), MallDto.class);
    }

    @Override
    public List<InventoryDto> addInventory(List<InventoryDto> inventoryDto) {
        InventoryEntity inventory = modelMapper.map(inventoryDto, InventoryEntity.class);
        return Collections.singletonList(modelMapper.map(inventoryRepository.save(inventory), InventoryDto.class));
    }

    @Override
    public List<InventoryDto> getInventory() {
        List<InventoryEntity> inventoryEntities = inventoryRepository.findAll(); // Fetch all users from the database
        return inventoryEntities.stream()
                .map(inventory -> modelMapper.map(inventory, InventoryDto.class)) // Map entities to DTOs
                .collect(Collectors.toList()); // Return a list of DTOs
    }

    @Override
    public List<InventoryDto> getInventoryByEmail(String email) {
        if (mallRepository.existsByEmail(email)) {
            List<InventoryEntity> inventory = mallRepository.findMallByEmail(email).getInventory();
            return inventory.stream()
                    .map(inventoryEntity -> modelMapper.map(inventoryEntity, InventoryDto.class))
                    .collect(Collectors.toList());
        }
        else {
            throw new ResourceNotFoundException("Mall not exist with Email : "+email);
        }
    }

    @Override
    public MallDto getMallByEmail(String email) {
        MallEntity mallEntity = mallRepository.findMallByEmail(email);

        return modelMapper.map(mallEntity, MallDto.class);
    }

    @Override
    public MallDto getMallByName(String name) {
        MallEntity mallEntity = mallRepository.findByMallName(name);

        return modelMapper.map(mallEntity,MallDto.class);
    }
}
