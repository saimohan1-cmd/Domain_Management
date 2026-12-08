package com.academicerp.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Payload for creating or updating a domain. All validation rules live here. */
public record DomainRequest(

        @NotBlank(message = "Program name is required")
        @Size(max = 100, message = "Program name must be at most 100 characters")
        @Pattern(regexp = "^[A-Za-z0-9][A-Za-z0-9 .&()/\\-]*$",
                 message = "Program name may contain only letters, digits, spaces and . & ( ) / -")
        String program,

        @NotNull(message = "Batch is required")
        @Min(value = 2000, message = "Batch must be a year between 2000 and 2100")
        @Max(value = 2100, message = "Batch must be a year between 2000 and 2100")
        Integer batch,

        @NotNull(message = "Capacity is required")
        @Min(value = 1, message = "Capacity must be at least 1")
        @Max(value = 5000, message = "Capacity must not exceed 5000")
        Integer capacity,

        @NotBlank(message = "Qualification required is mandatory")
        @Size(max = 255, message = "Qualification must be at most 255 characters")
        String qualification
) { }
