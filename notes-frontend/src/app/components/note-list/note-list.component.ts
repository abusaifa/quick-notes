import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Note, NotePage } from '../../models/note.model';
import { AuthService } from '../../services/auth.service';
import { NoteService } from '../../services/note.service';

@Component({
  selector: 'app-note-list',
  templateUrl: './note-list.component.html',
  styleUrls: ['./note-list.component.css']
})
export class NoteListComponent implements OnInit {
  notes: Note[] = [];
  loading: boolean = false;
  errorMessage: string = '';

  title: string = '';
  content: string = '';

  pageNumber: number = 0;
  pageSize: number = 5;
  totalPages: number = 0;
  totalElements: number = 0;
  userId: number = 0;
  userName: string = '';

  constructor(
    private noteService: NoteService,
    private authService: AuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    const user = this.authService.getCurrentUser();
    if (!user || !user.id) {
      this.router.navigate(['/login']);
      return;
    }
    this.userId = user.id;
    this.userName = user.firstName;
    this.loadNotes();
  }

  loadNotes(): void {
    this.loading = true;
    this.errorMessage = '';

    this.noteService.getUserNotes(this.userId, this.pageNumber, this.pageSize).subscribe({
      next: (page: NotePage) => {
        this.notes = page.content;
        this.totalPages = page.totalPages;
        this.totalElements = page.totalElements;
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Could not load notes. Make sure the backend is running.';
        this.loading = false;
      }
    });
  }

  addNote(): void {
    if (!this.title.trim()) return;

    const newNote: Note = {
      title: this.title,
      content: this.content,
      pinned: false,
      userId: this.userId
    };

    this.noteService.createNote(newNote).subscribe({
      next: () => {
        this.title = '';
        this.content = '';
        this.loadNotes();
      },
      error: () => {
        this.errorMessage = 'Failed to save note.';
      }
    });
  }

  togglePin(note: Note): void {
    if (!note.id) return;
    this.noteService.togglePin(note.id).subscribe({
      next: () => this.loadNotes()
    });
  }

  deleteNote(note: Note): void {
    if (!note.id) return;
    this.noteService.deleteNote(note.id).subscribe({
      next: () => this.loadNotes()
    });
  }

  previousPage(): void {
    if (this.pageNumber > 0) {
      this.pageNumber--;
      this.loadNotes();
    }
  }

  nextPage(): void {
    if (this.pageNumber + 1 < this.totalPages) {
      this.pageNumber++;
      this.loadNotes();
    }
  }
}
