package com.Navify.Controllers;

import com.Navify.Dto.MallDto;
import com.Navify.Entity.MallEntity;
import com.Navify.Repositories.MallRepository;
import com.Navify.Services.AdminService;
import com.Navify.Services.MallService;
import com.Navify.advice.ApiResponse;
import org.modelmapper.ModelMapper;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/admin")
public class AdminController {

    private final AdminService adminService;
    private final ModelMapper modelMapper;

    public AdminController(AdminService adminService, ModelMapper modelMapper) {
        this.adminService = adminService;
        this.modelMapper = modelMapper;
    }


    @PostMapping("/approveMall/{email}")
    public ResponseEntity<MallDto> approveMall(@PathVariable  String email){
        MallDto mall = adminService.approveMall(email);
        String result  = "Mall with email : "+email+"is successfully approved";
        return new ResponseEntity(mall,HttpStatus.OK);
    }
}
