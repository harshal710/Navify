package com.Navify.Services;

import com.Navify.Dto.UserDto;
import org.apache.catalina.User;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

public interface UserService {

    public UserDto addUser(UserDto user);
    public List<UserDto> getUsers();

    public UserDto getUserById(String userEmail);
    public UserDto updateUser(String userEmail, Map<String,Object> updates);

}
