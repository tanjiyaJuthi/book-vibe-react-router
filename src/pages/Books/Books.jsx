import { useContext, useState } from "react";
import { Tab, TabList, TabPanel, Tabs } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import { BookContext } from "../../context/BookContextProvider/BookContextProvider";
import ListedBookList from "../../component/ListedBookList/ListedBookList";

const Books = () => {
  const { storedBooks, wishLists } = useContext(BookContext);

  const [sortingType, setSortingType] = useState('');

  const getSortedBooks = (books) => {
    if (sortingType === 'pages') {
      return [...books].sort((a, b) => a.totalPages - b.totalPages);
    }
    
    if (sortingType === 'rating') {
      return [...books].sort((a, b) => a.rating - b.rating);
    }

    return books;
  };

  return (
    <div className="books-container max-w-7xl mx-auto mt-3 lg:mt-12 mb-20 lg:mb-40">
      <div className="mx-4 lg:mx-0">
        <h2 className="font-bold text-[28px] p-8 bg-gray-100 flex flex-1 justify-center items-center rounded-2xl">
          Books
        </h2>

        <div className="dropdown dropdown-bottom flex justify-center items-center mt-4 lg:mt-8">
          <div tabIndex={0} role="button" className="btn m-1 bg-[#23BE0A] text-white font-normal text-[14px] lg:text-[18px]">Sort By</div>

          <ul tabIndex="-1" className="dropdown-content menu bg-base-100 rounded-box z-1 p-2 shadow-sm">
            <li onClick={() => setSortingType('pages')}>
              <a>Pages</a>
            </li>

            <li onClick={() => setSortingType('rating')}>
              <a>Rating</a>
            </li>
          </ul>
        </div>

        <div className="tab-container mt-13 mb-8">
          <Tabs>
            <TabList>
              <Tab>Read Books</Tab>
              <Tab>Wishlist Books</Tab>
            </TabList>

            <TabPanel>
                <div className="mt-10">
                    {storedBooks.length === 0 ? (
                        <div className="h-[50vh] bg-gray-100 flex items-center justify-center rounded-2xl">
                            <h2 className="font-bold text-3xl">No data available!</h2>
                        </div>
                    ) : (
                    getSortedBooks(storedBooks).map((book) => (
                        <ListedBookList
                          key={book.bookId}
                          book={book}
                        />
                    ))
                    )}
                </div>
            </TabPanel>

            <TabPanel>
                <div className="mt-10">
                    {wishLists.length === 0 ? (
                        <div className="h-[50vh] bg-gray-100 flex items-center justify-center rounded-2xl">
                            <h2 className="font-bold text-3xl">No data available!</h2>
                        </div>
                    ) : (
                    getSortedBooks(wishLists).map((book) => (
                        <ListedBookList 
                          key={book.bookId} 
                          book={book} 
                        />
                    ))
                    )}
                </div>
            </TabPanel>
          </Tabs>
        </div>
      </div>
    </div>
  );
};

export default Books;
