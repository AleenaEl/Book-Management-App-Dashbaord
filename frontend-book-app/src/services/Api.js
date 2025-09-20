export const URL = "http://localhost:4000"

export const getBookAll = async () => {
    try {
        
        const response = await fetch(`${URL}/books`);
        if (!response.ok) {
            throw new Error("Failed to fetch books");
        }
        return response.json();
    } catch (error) {
        console.error("Error fetching book data", error);
        throw error;
    }
}

export const addBooks = async (data) => {
    try {
        
        const response = await fetch(`${URL}/books`, {
            method: 'POST',
            headers: {
                "Content-Type": "application/json",
            },
            body:JSON.stringify(data)
        })
        if (!response.ok) {
            throw new Error("Failed to add book");
        }
        return response.json();
    } catch (error) {
        console.error("Error adding book data", error);
        throw error;
    }
}


export const updateBook = async (bookData) => {
    try {
        const response = await fetch(`${URL}/books/${bookData.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify(bookData),
        });
        if (!response.ok) {
            throw new Error("Failed to update book");
        }
        return response.json();
    } catch (error) {
        console.error("Error updating book", error);
        throw error;
    }
};
export const DeleteBook = async (id) => {
    try {
        const response = await fetch(`${URL}/books/${id}`, {
            method: "DELETE",
       
        });
        if (!response.ok) {
            throw new Error("Failed to Delete book");
        }
        return response.json();
    } catch (error) {
        console.error("Error deleting book", error);
        throw error;
    }
};