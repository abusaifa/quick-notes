package com.example.notes.controller;

import com.example.notes.entity.Note;
import com.example.notes.service.NoteService;
import org.springframework.data.domain.Page;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@CrossOrigin(origins = "http://localhost:4200")
@RestController
@RequestMapping("/api/notes")
public class NoteController {

    private final NoteService noteService;

    public NoteController(NoteService noteService) {
        this.noteService = noteService;
    }

    @PostMapping
    public Note createNote(@RequestBody Note note) {
        return noteService.createNote(note);
    }

    @GetMapping
    public List<Note> getAllNotes() {
        return noteService.getAllNotes();
    }

    @GetMapping("/by-id")
    public Note getNoteById(@RequestParam int id) {
        return noteService.getNoteById(id);
    }

    @GetMapping("/user/{userId}")
    public Page<Note> getUserNotes(
            @PathVariable int userId,
            @RequestParam(defaultValue = "0") int pageNumber,
            @RequestParam(defaultValue = "5") int pageSize) {
        return noteService.getUserNotes(userId, pageNumber, pageSize);
    }

    @PutMapping("/{id}/toggle-pin")
    public Note togglePin(@PathVariable int id) {
        return noteService.togglePin(id);
    }

    @DeleteMapping("/{id}")
    public void deleteNote(@PathVariable int id) {
        noteService.deleteNote(id);
    }
}
