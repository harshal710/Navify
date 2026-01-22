package com.Navify.Services.Implementations;

import com.Navify.Dto.MallDto;
import com.Navify.Entity.MallEntity;
import com.Navify.Repositories.MallRepository;
import com.Navify.Services.AdminService;
import org.modelmapper.ModelMapper;
import org.springframework.stereotype.Service;

@Service
public class AdminServiceImpl implements AdminService {
    private final MallRepository mallRepository;
    private final ModelMapper modelMapper;

    public AdminServiceImpl(MallRepository mallRepository, ModelMapper modelMapper) {
        this.mallRepository = mallRepository;
        this.modelMapper = modelMapper;
    }

    @Override
    public MallDto approveMall(String email) {
        MallEntity mallEntity = mallRepository.findMallByEmail(email);
        mallEntity.setIsApproved(true);
        mallRepository.save(mallEntity);
        return modelMapper.map(mallEntity,MallDto.class);
    }
}
