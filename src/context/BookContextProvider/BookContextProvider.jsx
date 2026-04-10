import { createContext, useState } from "react";
import { toast } from "react-toastify";
import {
  addToLocalStorage,
  getAllFromLocalStorage,
  removeFromLocalStorage,
} from "../../utils/localStorage";

export const BookContext = createContext();

const BookContextProvider = ({ children }) => {
  // step1: store book
  const [storedBooks, setStoredBooks] = useState(() =>
    getAllFromLocalStorage("readList"),
  );

  const [wishLists, setWishLists] = useState(() =>
    getAllFromLocalStorage("wishList"),
  );

  const handleMarkAsRead = (currentBook) => {
    const isInReadLists = storedBooks.find(
      (book) => book?.bookId === currentBook.bookId,
    );

    if (isInReadLists) {
      toast.error("Already in Read List!");
      return;
    }

    const isInWishLists = wishLists.find(
      (book) => book && book.bookId === currentBook.bookId,
    );

    if (isInWishLists) {
      const updatedWish = removeFromLocalStorage(
        "wishList",
        currentBook.bookId,
      );

      setWishLists(updatedWish);
    }

    const { updatedData } = addToLocalStorage("readList", currentBook);

    setStoredBooks(updatedData);

    toast.success("Marked as Read!");
  };

  const handleWishLists = (currentBook) => {
    const isInReadLists = storedBooks.find(
      (book) => book?.bookId === currentBook.bookId,
    );

    if (isInReadLists) {
      toast.error("Already in Read List!");
      return;
    }

    const { updatedData, added } = addToLocalStorage("wishList", currentBook);

    if (!added) {
      toast.error("Already in Wish List!");
      return;
    }

    setWishLists(updatedData);

    toast.success("Added to Wish List!");
  };

  const data = {
    storedBooks,
    setStoredBooks,
    handleMarkAsRead,
    wishLists,
    setWishLists,
    handleWishLists,
  };

  return <BookContext.Provider value={data}>{children}</BookContext.Provider>;
};

export default BookContextProvider;
