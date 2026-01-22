package com.Navify.Services.Implementations;

import com.Navify.Dto.UserDto;
import com.Navify.Entity.UserEntity;
import com.Navify.Exceptions.ResourceAlreadyExistsException;

import com.Navify.Repositories.UserRepository;
import com.Navify.Services.UserService;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    public UserServiceImpl(UserRepository userRepository, ModelMapper modelMapper) {
        this.userRepository = userRepository;
        this.modelMapper = modelMapper;
    }

    private boolean isExist(String email){
        return userRepository.existsByEmail(email);
    }

    @Override
    public UserDto addUser(UserDto user) {
        if (!isExist(user.getEmail())) {
            UserEntity userEntity = modelMapper.map(user, UserEntity.class);
            System.out.println("HII");
            return modelMapper.map(userRepository.save(userEntity), UserDto.class);
        } else {
            throw new ResourceAlreadyExistsException("User with email " + user.getEmail() + " already exists.");
        }
    }

    @Override
    public List<UserDto> getUsers() {
        List<UserEntity> userEntities = userRepository.findAll(); // Fetch all users from the database
        return userEntities.stream()
                .map(userEntity -> modelMapper.map(userEntity, UserDto.class)) // Map entities to DTOs
                .collect(Collectors.toList()); // Return a list of DTOs
    }


    @Override
    public UserDto getUserById(String userId) {
        return null;
    }

    @Override
    public UserDto updateUser(String userId, Map<String, Object> updates) {
        return null;
    }
}
