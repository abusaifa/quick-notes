export interface Note {
  id?: number;
  title: string;
  content: string;
  pinned: boolean;
  userId: number;
}

export interface NotePage {
  content: Note[];
  totalElements: number;
  totalPages: number;
  number: number;
}
