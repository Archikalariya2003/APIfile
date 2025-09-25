# Books API

This is a simple REST API for managing a list of books using Node.js and Express. The API supports CRUD (Create, Read, Update, Delete) operations without the use of a database, storing data in memory.

## Project Structure

```
books-api
├── src
│   ├── app.js               # Entry point of the application
│   ├── routes
│   │   └── books.js         # Routes for book-related requests
│   ├── controllers
│   │   └── booksController.js # Controller for handling book operations
│   └── models
│       └── book.js          # Model defining the structure of a book
├── package.json              # NPM configuration file
└── README.md                 # Project documentation
```

## Setup Instructions

1. Clone the repository:
   ```
   git clone <repository-url>
   cd books-api
   ```

2. Install the dependencies:
   ```
   npm install
   ```

3. Start the server:
   ```
   npm start
   ```

4. The API will be running on `http://localhost:3000`.

## API Endpoints

- **GET /books**: Retrieve all books.
- **POST /books**: Add a new book. Requires a JSON body with `title` and `author`.
- **PUT /books/:id**: Update a book by its ID. Requires a JSON body with `title` and `author`.
- **DELETE /books/:id**: Remove a book by its ID.

## Notes

- This API does not persist data; all books are stored in memory and will be lost when the server restarts.
- Ensure that you have Node.js installed on your machine to run this project.