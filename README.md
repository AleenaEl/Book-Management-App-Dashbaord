# Book Management App Dashboard

A simple dashboard application for managing books. This project uses a mock API with JSON Server to handle CRUD (Create, Read, Update, Delete) operations for book data.

## About

This application provides a user-friendly interface to:
- View a list of books with filtering by genre and status.
- Add new books.
- Edit existing book details.
- Delete books.
- Paginate through the book list.

The project is built using React, React Query for data fetching and mutations, and shadcn/ui for components, with toast notifications for user feedback.

## Screenshots

1. Dashboard with Loading State

<img width="1916" height="906" alt="image" src="https://github.com/user-attachments/assets/4299a35b-9fb9-4ac7-aee3-c85880914d73" />


Skeleton loading state while fetching books.

2. Book List with Pagination

<img width="1902" height="917" alt="image" src="https://github.com/user-attachments/assets/d174ef61-5ad5-43ed-9141-ef664b3fd931" />
<img width="1913" height="907" alt="image" src="https://github.com/user-attachments/assets/6f128a27-794f-4a6a-b218-3824c0511eee" />

Filtered book list with pagination controls.

3. Add/Edit Book Form
<img width="1916" height="912" alt="image" src="https://github.com/user-attachments/assets/2f40bb29-d0fa-4555-8a7b-4546389d7c4d" />


Form for adding or editing book details.

## Prerequisites

- Node.js (v14 or higher)
- npm or yarn

## Setup Instructions

1. **Clone the Repository**
   ```bash
   git clone https://github.com/AleenaEl/Book-Management-App-Dashbaord.git
   cd Book-Management-App-Dashbaord
   ```

2. **Install Dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Set Up JSON Server**
   - Ensure a `db.json` file is present in the project root with the following structure:
     ```json
     {
       "books": [
         {
           "id": 1,
           "title": "Sample Book",
           "author": "John Doe",
           "genre": "Fiction",
           "publishedYear": 2020,
           "status": "Available"
         }
       ]
     }
     ```
   - Start the JSON Server:
     ```bash
     npx json-server --watch db.json --port 4000
     ```

4. **Run the Application**
   ```bash
   npm start
   # or
   yarn start
   ```
   Open `http://localhost:3000` (or the port specified in your setup) to view the dashboard.

## Usage

- **Filter Books**: Use the genre and status dropdowns to filter the book list.
- **Search**: Enter a title or author name in the search bar to find specific books.
- **Add Book**: Click "Add Book" to open a form and submit new book details.
- **Edit Book**: Click the edit icon next to a book to modify its details.
- **Delete Book**: Click the trash icon to delete a book (confirmation required).
- **Pagination**: Navigate through pages of books using the pagination controls.

## Features

- Real-time data fetching and updates using React Query.
- Skeleton loading state during data fetch.
- Toast notifications for success and error messages.
- Responsive design with shadcn/ui components.

## Technologies Used

- **Frontend**: React, React Query, shadcn/ui
- **API**: JSON Server (mock API)
- **Styling**: Tailwind CSS (via shadcn/ui)
- **Notifications**: React-hot-toast

## Notes

- This project uses a mock API for demonstration purposes.
- Ensure the JSON Server is running on `http://localhost:4000` for the app to function correctly.
- Customize the `db.json` file to add or modify initial book data.

