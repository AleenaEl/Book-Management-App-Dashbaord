import React, { useEffect } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

import { useForm } from 'react-hook-form';

function BookForm({
  open,
  onOpenChange,
  book,
  onSave,
  loading = false,
  genres,
}) {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    setValue,
    watch,
  } = useForm({
    defaultValues: {
      title: "",
      author: "",
      genre: "",
      publishedYear: new Date().getFullYear(),
      status: "Available",
    },
  });

  const selectedGenre = watch("genre");
  const selectedStatus = watch("status");


  useEffect(() => {
    if (open) {
      if (book) {
        
        reset({
          title: book.title,
          author: book.author,
          genre: book.genre,
          publishedYear: book.publishedYear,
          status: book.status,
        });
      } else {
        
        reset({
          title: "",
          author: "",
          genre: "",
          publishedYear: new Date().getFullYear(),
          status: "Available",
        });
      }
    }
  }, [open, book, reset]);

  const onSubmit = (data) => {
    onSave(data);
  };

  const currentYear = new Date().getFullYear();

  return (
    <Dialog open={open} onOpenChange={onOpenChange} className="bg-white">
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>{book ? "Edit Book" : "Add New Book"}</DialogTitle>
        </DialogHeader>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 ">
          <div className="space-y-2">
            <Label htmlFor="title">Title *</Label>
            <Input
              id="title"
              {...register("title", {
                required: "Title is required",
                minLength: {
                  value: 2,
                  message: "Title must be at least 2 characters",
                },
              })}
              placeholder="Enter book title"
            />
            {errors.title && (
              <p className="text-sm text-destructive">{errors.title.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="author">Author *</Label>
            <Input
              id="author"
              {...register("author", {
                required: "Author is required",
                minLength: {
                  value: 2,
                  message: "Author name must be at least 2 characters",
                },
              })}
              placeholder="Enter author name"
            />
            {errors.author && (
              <p className="text-sm text-destructive">
                {errors.author.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="genre">Genre *</Label>
            <Select
              value={selectedGenre}
              onValueChange={(value) => setValue("genre", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select a genre" />
              </SelectTrigger>
              <SelectContent>
                {genres.map((genre) => (
                  <SelectItem key={genre} value={genre}>
                    {genre}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            <input
              type="hidden"
              {...register("genre", { required: "Genre is required" })}
            />
            {errors.genre && (
              <p className="text-sm text-destructive">{errors.genre.message}</p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="publishedYear">Published Year *</Label>
            <Input
              id="publishedYear"
              type="number"
              {...register("publishedYear", {
                required: "Published year is required",
                min: {
                  value: 1000,
                  message: "Year must be after 1000",
                },
                max: {
                  value: currentYear,
                  message: `Year cannot be after ${currentYear}`,
                },
                valueAsNumber: true,
              })}
              placeholder="Enter published year"
            />
            {errors.publishedYear && (
              <p className="text-sm text-destructive">
                {errors.publishedYear.message}
              </p>
            )}
          </div>

          <div className="space-y-2">
            <Label htmlFor="status">Status *</Label>
            <Select
              value={selectedStatus}
              onValueChange={(value) => setValue("status", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Select status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Available">Available</SelectItem>
                <SelectItem value="Issued">Issued</SelectItem>
              </SelectContent>
            </Select>
            <input
              type="hidden"
              {...register("status", { required: "Status is required" })}
            />
            {errors.status && (
              <p className="text-sm text-destructive">
                {errors.status.message}
              </p>
            )}
          </div>

          <div className="flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-2 space-y-2 space-y-reverse sm:space-y-0 pt-4">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              disabled={loading}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              disabled={loading}
              className="bg-black text-white"
            >
              {loading ? "Saving..." : book ? "Update Book" : "Add Book"}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default BookForm