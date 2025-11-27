package com.example.backend;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/attendees")
@CrossOrigin(origins = {"http://localhost:3000", "http://localhost:5173", "http://localhost:30040", "http://localhost:31236"}) // frontend URL
public class AttendeeController {

    @Autowired
    private AttendeeRepository attendeeRepository;

    // 🟢 Create
    @PostMapping
    public Attendee createAttendee(@RequestBody Attendee attendee) {
        return attendeeRepository.save(attendee);
    }

    // 🔵 Read all
    @GetMapping
    public List<Attendee> getAllAttendees() {
        return attendeeRepository.findAll();
    }

    // 🔴 Delete
    @DeleteMapping("/{id}")
    public void deleteAttendee(@PathVariable Long id) {
        attendeeRepository.deleteById(id);
    }
}
