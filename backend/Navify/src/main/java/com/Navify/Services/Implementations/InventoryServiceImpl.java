package com.Navify.Services.Implementations;

import com.Navify.Dto.InventoryDto;
import com.Navify.Entity.InventoryEntity;
import com.Navify.Entity.MallEntity;
import com.Navify.Exceptions.ResourceNotFoundException;
import com.Navify.Repositories.InventoryRepository;
import com.Navify.Repositories.MallRepository;
import com.Navify.Services.InventoryService;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class InventoryServiceImpl implements InventoryService {
    private final InventoryRepository inventoryRepository;
    private final MallRepository mallRepository;
    private final ModelMapper modelMapper;

    public InventoryServiceImpl(InventoryRepository inventoryRepository, MallRepository mallRepository, ModelMapper modelMapper) {
        this.inventoryRepository = inventoryRepository;
        this.mallRepository = mallRepository;
        this.modelMapper = modelMapper;
    }


    @Override
    public List<InventoryDto> addInventoryToMall(String mallName, List<InventoryDto> inventoryList) {
        if (!mallRepository.existsByMallName(mallName)) {
            throw new ResourceNotFoundException("Mall with Name " + mallName + " Not exists");
        }

        MallEntity mallEntity = mallRepository.findByMallName(mallName);

        List<InventoryEntity> inventoryEntities = inventoryList.stream()
                .map(dto -> {
                    InventoryEntity inventory = modelMapper.map(dto, InventoryEntity.class);
                    inventory.setEmail(mallEntity.getEmail());
                    return inventory;
                })
                .collect(Collectors.toList());

        mallEntity.getInventory().addAll(inventoryEntities);
        mallRepository.save(mallEntity);

        return inventoryList;
    }
}
