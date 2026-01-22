package com.Navify.advice;

import lombok.Builder;
import lombok.Data;
import org.springframework.http.HttpStatus;

import java.util.List;

@Data
@Builder
public class Apierrors {
    private HttpStatus satusCode;
    private String message;
    private List<String> errorList;
}
