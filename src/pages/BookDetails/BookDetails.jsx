import { useContext } from "react";
import { useLoaderData, useParams } from "react-router";
import { BookContext } from "../../context/BookContextProvider/BookContextProvider";

const BookDetails = () => {
    const { bookId } = useParams();
    const books = useLoaderData();

    const book = books.find((book) => book.bookId === Number(bookId));

    const { handleMarkAsRead, handleWishLists } = useContext(BookContext);

    return (
        <div className="book-details-container max-w-7xl mx-auto mt-3 lg:mt-12 flex gap-12 justify-between mb-20 lg:mb-40">
            <div className="flex flex-col lg:flex-row gap-12 justify-between mx-4 lg:mx-0  items-center">
                <div className="bg-gray-100 p-10 rounded-2xl flex-1">
                    <img
                        src={book.image}
                        alt={book.bookName}
                        className="w-full h-auto object-contain"
                    />
                </div>

                <div className="flex-1">
                    <h2 className="font-bold text-[25px] lg:text-[40px]">
                        {book.bookName}
                    </h2>

                    <p className="font-medium text-[14px] lg:text-[20px] text-[#131313]/80">
                        By: {book.author}
                    </p>

                    <div className="divider"></div>

                    <p className="text-[#131313]/80 font-medium text-[14px] lg:text-[20px]">
                        {book.category}
                    </p>

                    <div className="divider"></div>

                    <p className="text-[#131313]/70 text-[14px] lg:text-[16px]">
                        <span className="font-bold text-black">Review:</span> {book.review}
                    </p>

                    <p className="mt-6">
                        {book.tags.map((tag) => (
                        <span
                            key={tag}
                            className="inline-block mr-2 bg-[#23BE0A]/5 py-1 px-4 rounded-4xl text-[#23BE0A] text-[14px] lg:text-[18px]"
                        >
                            {tag}
                        </span>
                        ))}
                    </p>

                    <div className="divider"></div>

                    <div className="space-y-3 mt-6 text-[12px] lg:text-[16px]">
                        <div className="flex">
                        <span className="w-48 text-[#131313]/70">Number of Pages:</span>
                        <span className="font-bold">{book.totalPages}</span>
                        </div>

                        <div className="flex">
                        <span className="w-48 text-[#131313]/70">Publisher:</span>
                        <span className="font-bold">{book.publisher}</span>
                        </div>

                        <div className="flex">
                        <span className="w-48 text-[#131313]/70">
                            Year of Publishing:
                        </span>
                        <span className="font-bold">{book.yearOfPublishing}</span>
                        </div>

                        <div className="flex">
                        <span className="w-48 text-[#131313]/70">Rating:</span>
                        <span className="font-bold">{book.rating}</span>
                        </div>
                    </div>

                    <div className="flex gap-4 mt-8 ">
                        <button
                        onClick={() => handleMarkAsRead(book)}
                        className="btn font-normal text-[14px] lg:text-[18px]"
                        >
                        Mark as Read
                        </button>

                        <button 
                            onClick={() => handleWishLists(book)}
                            className="btn bg-[#50B1C9] text-white font-normal text-[14px] lg:text-[18px]"
                        >
                            Add to Wishlist
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default BookDetails;
