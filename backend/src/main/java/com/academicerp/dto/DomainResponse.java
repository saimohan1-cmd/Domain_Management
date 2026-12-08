package com.academicerp.dto;

import com.academicerp.entity.Domain;

public record DomainResponse(
        Long id,
        String program,
        Integer batch,
        Integer capacity,
        String qualification,
        long enrolled,
        long seatsAvailable
) {
    public static DomainResponse from(Domain d, long enrolled) {
        return new DomainResponse(d.getId(), d.getProgram(), d.getBatch(), d.getCapacity(),
                d.getQualification(), enrolled, Math.max(0, d.getCapacity() - enrolled));
    }
}
