import React, { useEffect, useMemo, useState } from 'react'

import { Input } from './ui/input';
import { Button } from './ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Skeleton } from "./ui/skeleton";
import {
  Pagination,
  PaginationContent,
  PaginationItem,
  PaginationLink,
  PaginationNext,
  PaginationPrevious,
} from "./ui/pagination";
import {
  Plus,
  Search,
  Edit,
  Trash2,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { Alert, AlertDescription } from "./ui/alert";


import { genres, mockBooks } from '@/services/mockData';
import BookForm from './BookForm';
import { DeleteConfirmDialog } from './DeleteConfirmDialog';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { addBooks, DeleteBook, getBookAll, updateBook } from '@/services/Api';
import toast, { Toaster } from 'react-hot-toast';

function BookDashboard() {
  const [genreFilter, setGenreFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingBook, setEditingBook] = useState(null);
  const [deletingBook, setDeletingBook] = useState(null);

  const booksPerPage = 10;

  const queryClient = useQueryClient();

  const {
    data: books = [],
    isLoading,
    error,
  } = useQuery({
    queryKey: ["books"],
    queryFn: getBookAll,
  });

  const addBookMutations = useMutation({
    mutationFn: addBooks,
    onSuccess: () => {
      queryClient.invalidateQueries(["books"]);
      setIsFormOpen(false);
      toast.success("Books Details added successfully");
    },
    onError: (error) => {
      toast.error("Error adding book:", error);
    },
  });

  const updateBookMutation = useMutation({
    mutationFn: updateBook,
    onSuccess: () => {
      queryClient.invalidateQueries(["books"]);
      setIsFormOpen(false);
      setEditingBook(null);
      toast.success("Books Details edited successfully");
    },
    onError: (error) => {
      console.error("Error updating book:", error);
      toast.error("Error updating book:", error);
    },
  });

  const deleteBookMutation = useMutation({
    mutationFn: DeleteBook,
    onSuccess: () => {
      queryClient.invalidateQueries(["books"]);
      setDeletingBook(null);
      toast.success("Books Details Deleted successfully");
    },
    onError: (error) => {
      console.error("Error Deleted book:", error);
      toast.error("Error Deleted book:", error);
    },
  });

  const handleSaveBook = (data) => {
    if (editingBook) {
      updateBookMutation.mutate({ ...data, id: editingBook.id });
    } else {
      addBookMutations.mutate(data);
    }
  };

  const confirmDelete = () => {
    if (deletingBook) {
      deleteBookMutation.mutate(deletingBook.id);
    }
  };

  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      const matchesSearch =
        book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        book.author.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesGenre = genreFilter === "all" || book.genre === genreFilter;
      const matchesStatus =
        statusFilter === "all" || book.status === statusFilter;

      return matchesSearch && matchesGenre && matchesStatus;
    });
  }, [books, searchTerm, genreFilter, statusFilter]);

const totalPages = Math.ceil(filteredBooks.length / booksPerPage);
const startIndex = (currentPage - 1) * booksPerPage;
const paginatedBooks = filteredBooks.slice(
  startIndex,
  startIndex + booksPerPage
);

const handlePreviousPage = () => {
  if (currentPage > 1) {
    setCurrentPage(currentPage - 1);
  }
};

const handleNextPage = () => {
  if (currentPage < totalPages) {
    setCurrentPage(currentPage + 1);
  }
};

  const handleAddBook = () => {
    setEditingBook(null);
    setIsFormOpen(true);
  };

  const handleEditBook = (book) => {
    setEditingBook(book);
    setIsFormOpen(true);
  };

  const handleDeleteBook = (book) => {
    setDeletingBook(book);
  };

  useEffect(() => {
    setCurrentPage(1);
  }, [searchTerm, genreFilter, statusFilter]);

  return (
    <>
      <div className="space-y-6 ">
        {isLoading ? (
          <Skeleton className="h-12 w-full bg-gray-200" />
        ) : error ? (
          <div className="space-y-6">
            <Alert variant="destructive">
              <AlertCircle className="h-4 w-4" />
              <AlertDescription className="flex items-center justify-between">
                <span>{error.message}</span>
              </AlertDescription>
            </Alert>
          </div>
        ) : (
          <>
            <div className="flex flex-col sm:flex-row gap-4 justify-between items-start sm:items-center">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search by title or author..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button
                onClick={handleAddBook}
                className="shrink-0 bg-black text-white"
                disabled={addBookMutations.isLoading}
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Book
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Select value={genreFilter} onValueChange={setGenreFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by genre" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Genres</SelectItem>
                  {genres.map((genre) => (
                    <SelectItem key={genre} value={genre}>
                      {genre}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger>
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Available">Available</SelectItem>
                  <SelectItem value="Issued">Issued</SelectItem>
                </SelectContent>
              </Select>

              <div className="text-muted-foreground flex items-center">
                Showing {filteredBooks.length} book
                {filteredBooks.length !== 1 ? "s" : ""}
              </div>
            </div>
          </>
        )}
        <Card>
          <CardHeader>
            <CardTitle>Books Collection</CardTitle>
          </CardHeader>
          <CardContent>
            {isLoading ? (
              <div className="overflow-x-auto">
                <div className="space-y-4">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Skeleton key={i} className="h-12 w-full bg-gray-200" />
                  ))}
                </div>
              </div>
            ) : error ? (
              <div className="text-center py-8">
                <AlertCircle className="h-16 w-16 mx-auto text-muted-foreground" />
                <h3 className="font-medium mb-2 text-red-500">
                  JSON Server Not Running || Error: {error.message}
                </h3>
              </div>
            ) : paginatedBooks.length === 0 ? (
              <div className="text-center py-8 text-muted-foreground">
                No books found matching your criteria.
              </div>
            ) : (
              <>
                <div className="overflow-x-auto">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Title</TableHead>
                        <TableHead>Author</TableHead>
                        <TableHead>Genre</TableHead>
                        <TableHead>Published Year</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {paginatedBooks.map((book) => (
                        <TableRow key={book.id}>
                          <TableCell className="font-medium">
                            {book.title}
                          </TableCell>
                          <TableCell>{book.author}</TableCell>
                          <TableCell>{book.genre}</TableCell>
                          <TableCell>{book.publishedYear}</TableCell>
                          <TableCell>
                            <Badge
                              className={`text-black ${
                                book.status === "Available"
                                  ? "bg-green-300"
                                  : "bg-yellow-600"
                              }`}
                              variant={
                                book.status === "Available"
                                  ? "default"
                                  : "secondary"
                              }
                            >
                              {book.status}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <div className="flex justify-end gap-2">
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleEditBook(book)}
                                disabled={updateBookMutation.isLoading}
                              >
                                <Edit className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="outline"
                                size="sm"
                                onClick={() => handleDeleteBook(book)}
                                disabled={deleteBookMutation.isLoading}
                              >
                                <Trash2 className="h-4 w-4 text-red-500" />
                              </Button>
                            </div>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                <Pagination className="mt-4">
                  <PaginationContent>
                    <PaginationItem>
                      <PaginationPrevious
                        onClick={handlePreviousPage}
                        className={
                          currentPage === 1
                            ? "pointer-events-none opacity-50"
                            : "cursor-pointer"
                        }
                        disabled={currentPage === 1}
                      />
                    </PaginationItem>
                    <PaginationItem>
                      <PaginationNext
                        onClick={ handleNextPage}
                        className={
                          currentPage === totalPages
                            ? "pointer-events-none opacity-50"
                            : "cursor-pointer"
                        }
                        disabled={currentPage === totalPages}
                      />
                    </PaginationItem>
                  </PaginationContent>
                </Pagination>
              </>
            )}
          </CardContent>
        </Card>

        <BookForm
          open={isFormOpen}
          onOpenChange={setIsFormOpen}
          book={editingBook}
          onSave={handleSaveBook}
          loading={addBookMutations.isLoading}
          genres={genres}
        />

        <DeleteConfirmDialog
          open={!!deletingBook}
          onOpenChange={() => setDeletingBook(null)}
          bookTitle={deletingBook?.title || ""}
          onConfirm={confirmDelete}
          loading={deleteBookMutation.isLoading}
        />
      </div>
    </>
  );
}

export default BookDashboard;