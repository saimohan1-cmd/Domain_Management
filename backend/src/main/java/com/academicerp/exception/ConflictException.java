package com.academicerp.exception;

/** Duplicate data or an operation blocked by existing data -> HTTP 409 */
public class ConflictException extends RuntimeException {
    public ConflictException(String message) { super(message); }
}
