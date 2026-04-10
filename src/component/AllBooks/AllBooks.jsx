import { use } from "react";
import Book from "../Book/Book";

const bookPromise = fetch("/booksData.json").then((res) => res.json());

const AllBooks = () => {
  const books = use(bookPromise);

  console.log(books);

  return (
    <div className="all-books-container mx-4 lg:mx-0 mt-10 lg:mt-25">
      <h2 className="font-bold text-[30px] lg:text-[40px] text-center mb-5 lg:mb-9">Books</h2>
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {books.map((book) => (
            <Book key={book.bookId} book={book} />
        ))}
      </div>
    </div>
  );
};

export default AllBooks;
