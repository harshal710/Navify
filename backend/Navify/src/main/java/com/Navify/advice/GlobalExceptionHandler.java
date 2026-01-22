package com.Navify.advice;

import com.Navify.Exceptions.ResourceAlreadyExistsException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(ResourceAlreadyExistsException.class)
    public ResponseEntity<ApiResponse<?>> handleUserAlreadyExists(ResourceAlreadyExistsException ex) {
        Apierrors errors = Apierrors.builder()
                .satusCode(HttpStatus.CONFLICT)
                .message(ex.getMessage())
                .errorList(List.of("Conflict with user data"))
                .build();
        return new ResponseEntity<>(new ApiResponse<>(errors), HttpStatus.CONFLICT);
    }


}
