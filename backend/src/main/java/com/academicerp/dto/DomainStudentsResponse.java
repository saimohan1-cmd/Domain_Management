package com.academicerp.dto;

import java.util.List;

/** A domain together with the students enrolled in it. */
public record DomainStudentsResponse(DomainResponse domain, List<StudentResponse> students) { }
