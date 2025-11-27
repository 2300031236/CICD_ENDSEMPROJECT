package com.example.backend;

import org.springframework.data.jpa.repository.JpaRepository;

// This interface gives CRUD methods like save(), findAll(), deleteById(), etc.
public interface EventRepository extends JpaRepository<Event, Long> {
}
