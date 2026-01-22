package com.Navify.Services.Implementations;

import com.Navify.Dto.ShoppingListDto;
import com.Navify.Dto.MallComparisonDto;
import com.Navify.Entity.InventoryEntity;
import com.Navify.Entity.MallEntity;
import com.Navify.Entity.UserShoppingListEntity;
import com.Navify.Exceptions.ResourceNotFoundException;
import com.Navify.Repositories.InventoryRepository;
import com.Navify.Repositories.MallRepository;
import com.Navify.Repositories.UserShoppingListRepository;
import com.Navify.Services.ShoppingListService;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class ShoppingListServiceImpl implements ShoppingListService {
    private final UserShoppingListRepository shoppingListRepository;
    private final MallRepository mallRepository;
    private final InventoryRepository inventoryRepository;
    private final ModelMapper modelMapper;

    public ShoppingListServiceImpl(UserShoppingListRepository shoppingListRepository,
                                   MallRepository mallRepository,
                                   InventoryRepository inventoryRepository,
                                   ModelMapper modelMapper) {
        this.shoppingListRepository = shoppingListRepository;
        this.mallRepository = mallRepository;
        this.inventoryRepository = inventoryRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public ShoppingListDto addShoppingList(ShoppingListDto shoppingListDto) {
        UserShoppingListEntity shoppingList = new UserShoppingListEntity();
        shoppingList.setEmail(shoppingListDto.getEmail());
        shoppingList.setLocation(shoppingListDto.getLocation());
        shoppingList.setProductNames(shoppingListDto.getProductNames());
        shoppingListRepository.save(shoppingList);
        return shoppingListDto;
    }

    @Override
    public List<MallComparisonDto> getBestMallsForShopping(String userEmail) {
        // Get user's shopping list
        List<UserShoppingListEntity> userLists = shoppingListRepository.findByEmail(userEmail);

        if (userLists.isEmpty()) {
            throw new ResourceNotFoundException("No shopping lists found for user: " + userEmail);
        }

        UserShoppingListEntity userShoppingList = userLists.get(0);
        String userLocation = userShoppingList.getLocation();
        List<String> productNames = userShoppingList.getProductNames();

        System.out.println("User location: " + userLocation);
        System.out.println("Products: " + String.join(", ", productNames));

        // Get all malls (temporarily removing location filter for debugging)
        List<MallEntity> malls = mallRepository.findAll();
        System.out.println("Found " + malls.size() + " malls in total");

        // Log mall locations to debug
        for (MallEntity mall : malls) {
            System.out.println("Mall: " + mall.getMallName() + ", Location: " + mall.getLocation());
        }

        // Filter by location (case-insensitive)
        List<MallEntity> filteredMalls = malls.stream()
                .filter(mall -> mall.getLocation() != null &&
                        mall.getLocation().equalsIgnoreCase(userLocation))
                .collect(Collectors.toList());

        System.out.println("Found " + filteredMalls.size() + " malls matching location: " + userLocation);

        List<MallComparisonDto> mallComparisons = new ArrayList<>();

        // For each mall, calculate total cost for the shopping list
        for (MallEntity mall : filteredMalls) {
            double totalCost = 0;
            Map<String, Double> itemPrices = new HashMap<>();
            boolean hasAllItems = true;

            System.out.println("Checking products for mall: " + mall.getMallName());

            for (String productName : productNames) {
                // Directly use the mall's inventory from the entity
                Optional<InventoryEntity> matchingProduct = mall.getInventory().stream()
                        .filter(inv -> inv.getProductName().equalsIgnoreCase(productName))
                        .findFirst();

                if (matchingProduct.isPresent()) {
                    Double price = matchingProduct.get().getPrice();
                    totalCost += price;
                    itemPrices.put(productName, price);
                    System.out.println("Found product: " + productName + " with price: " + price);
                } else {
                    System.out.println("Product not found: " + productName);
                    // If you want to only include malls that have all items:
                    // hasAllItems = false;
                    // break;
                }
            }

            // Only add this mall if it has prices for at least some products
            if (!itemPrices.isEmpty()) {
                mallComparisons.add(new MallComparisonDto(mall.getMallName(),mall.getMallAddress(), totalCost, itemPrices));
                System.out.println("Added mall comparison for: " + mall.getMallName() +
                        " with total cost: " + totalCost);
            }
        }

        return mallComparisons.stream()
                .sorted(Comparator.comparingDouble(MallComparisonDto::getTotalPrice))
                .limit(3)
                .collect(Collectors.toList());
    }
}