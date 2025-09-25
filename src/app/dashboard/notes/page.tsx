
'use client';
import { useState } from 'react';
import { format } from 'date-fns';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { PlusCircle, StickyNote, Edit, Trash2 } from "lucide-react";
import type { Note } from "@/lib/types";
import NoteForm from './NoteForm';
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog';
import { courses } from '@/lib/courses';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from '@/components/ui/tooltip';
import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, doc, DocumentData } from 'firebase/firestore';
import { addDocumentNonBlocking, updateDocumentNonBlocking, deleteDocumentNonBlocking } from '@/firebase';

export default function NotesPage() {
  const { user } = useUser();
  const firestore = useFirestore();
  const [selectedNote, setSelectedNote] = useState<Note | null>(null);
  const [isFormOpen, setFormOpen] = useState(false);

  const notesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return collection(firestore, 'users', user.uid, 'notes');
  }, [firestore, user]);

  const { data: notes, isLoading } = useCollection<DocumentData>(notesQuery);

  const handleCreateNew = () => {
    setSelectedNote(null);
    setFormOpen(true);
  };

  const handleEdit = (note: Note) => {
    setSelectedNote(note);
    setFormOpen(true);
  };

  const handleDelete = (noteId: string) => {
    if (!firestore || !user) return;
    const noteRef = doc(firestore, 'users', user.uid, 'notes', noteId);
    deleteDocumentNonBlocking(noteRef);
  };
  
  const handleSave = (data: Omit<Note, 'id' | 'userId' | 'lastUpdated'>) => {
    if (!firestore || !user) return;
    
    if (selectedNote) {
      const noteRef = doc(firestore, 'users', user.uid, 'notes', selectedNote.id);
      updateDocumentNonBlocking(noteRef, {
        ...data,
        lastUpdated: new Date().toISOString(),
      });
    } else {
      const notesCollection = collection(firestore, 'users', user.uid, 'notes');
      addDocumentNonBlocking(notesCollection, {
        ...data,
        userId: user.uid,
        lastUpdated: new Date().toISOString(),
      });
    }
    setFormOpen(false);
    setSelectedNote(null);
  };

  const getCourseTitle = (courseId: string | null) => {
    if (!courseId) return "General Note";
    return courses.find(c => c.id === courseId)?.title || "Unknown Course";
  };

  if (isFormOpen) {
    return <NoteForm note={selectedNote} onSave={(data) => handleSave(data)} onCancel={() => setFormOpen(false)} />;
  }

  return (
    <TooltipProvider>
      <div className="container mx-auto px-4 py-12">
        <section className="flex justify-between items-center mb-12">
          <div>
            <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">
              My Notes
            </h1>
            <p className="text-lg text-muted-foreground">
              Your personal space for ideas, strategies, and course takeaways.
            </p>
          </div>
          <Tooltip>
            <TooltipTrigger asChild>
              <Button onClick={handleCreateNew}>
                <PlusCircle className="mr-2" />
                Create Note
              </Button>
            </TooltipTrigger>
            <TooltipContent>
              <p>Create a new note to capture your thoughts.</p>
            </TooltipContent>
          </Tooltip>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {isLoading && <p>Loading notes...</p>}
          {!isLoading && notes && notes.length > 0 ? (notes as Note[]).map(note => (
            <Card key={note.id} className="border-border/60 flex flex-col">
              <CardHeader>
                <CardTitle className="font-headline text-xl flex items-center gap-2">
                  <StickyNote className="w-5 h-5 text-primary" />
                  {note.title}
                </CardTitle>
                <CardDescription>
                  For: <span className="font-medium text-foreground">{getCourseTitle(note.courseId)}</span>
                </CardDescription>
              </CardHeader>
              <CardContent className="flex-grow">
                <p className="text-muted-foreground line-clamp-4">{note.content}</p>
              </CardContent>
              <div className="p-6 pt-0 mt-auto">
                <p className="text-xs text-muted-foreground mb-4">
                  Last updated: {format(new Date(note.lastUpdated), "MMM d, yyyy")}
                </p>
                <div className="flex gap-2">
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <Button variant="outline" size="sm" onClick={() => handleEdit(note)}>
                        <Edit className="mr-1" /> Edit
                      </Button>
                    </TooltipTrigger>
                    <TooltipContent>
                      <p>Edit this note.</p>
                    </TooltipContent>
                  </Tooltip>
                  <AlertDialog>
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <AlertDialogTrigger asChild>
                          <Button variant="destructive" size="sm">
                              <Trash2 className="mr-1" /> Delete
                          </Button>
                        </AlertDialogTrigger>
                      </TooltipTrigger>
                      <TooltipContent>
                        <p>Delete this note.</p>
                      </TooltipContent>
                    </Tooltip>
                    <AlertDialogContent>
                      <AlertDialogHeader>
                        <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                        <AlertDialogDescription>
                          This action cannot be undone. This will permanently delete your note titled &quot;{note.title}&quot;.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction onClick={() => handleDelete(note.id)}>
                          Continue
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </div>
              </div>
            </Card>
          )) : (
            <div className="col-span-full text-center py-16 bg-card rounded-lg border-2 border-dashed">
              <StickyNote className="mx-auto h-12 w-12 text-muted-foreground" />
              <h3 className="mt-4 text-lg font-semibold">No notes yet</h3>
              <p className="mt-1 text-sm text-muted-foreground">Click &quot;Create Note&quot; to get started.</p>
            </div>
          )}
        </div>
      </div>
    </TooltipProvider>
  );
}
