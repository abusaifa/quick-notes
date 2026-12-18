import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Note, NotePage } from '../models/note.model';
import { AuthService } from './auth.service';

@Injectable({ providedIn: 'root' })
export class NoteService {
  private readonly apiUrl = 'http://localhost:8080/api/notes';

  constructor(private http: HttpClient, private authService: AuthService) {}

  getUserNotes(userId: number, pageNumber: number, pageSize: number): Observable<NotePage> {
    return this.http.get<NotePage>(
      `${this.apiUrl}/user/${userId}?pageNumber=${pageNumber}&pageSize=${pageSize}`,
      { headers: this.authService.getAuthHeaders() }
    );
  }

  createNote(note: Note): Observable<Note> {
    return this.http.post<Note>(this.apiUrl, note, {
      headers: this.authService.getAuthHeaders()
    });
  }

  togglePin(id: number): Observable<Note> {
    return this.http.put<Note>(`${this.apiUrl}/${id}/toggle-pin`, {}, {
      headers: this.authService.getAuthHeaders()
    });
  }

  deleteNote(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`, {
      headers: this.authService.getAuthHeaders()
    });
  }
}
