import { Link } from "react-router";

const Book = ({ book }) => {
    return (
        <Link to={`/books/${book.bookId}`} className="border border-gray-200 rounded-2xl p-6 book-container">
            <div className="py-8 px-24 bg-gray-100 rounded-2xl flex items-center justify-center h-64">
                <img
                    src={book.image}
                    alt={book.bookName}
                    className="max-h-full object-contain"
                />
            </div>

            <div className="mt-6">
                {book.tags.map(tag => (
                    <span key={tag} className="inline-block mr-2 bg-[#23BE0A]/5 py-1 px-4 rounded-4xl text-[#23BE0A] text-[18px]">
                        {tag}
                    </span>
                ))}
            </div>

            <div className="book-tittle">
                <h3 className="font-bold text-[24px] mt-4">{book.bookName}</h3>
                
                <p className="font-medium text-[#131313]/80 mt-4">By: {book.author}</p>
            </div>

            <hr className="border-t-2 border-dashed border-gray-300 my-5" />

            <div className="flex justify-between font-medium text-[#131313]/80 tag-rating">
                <p>{book.category}</p>

                <p className='flex gap-2'>
                    Rating: {book.rating} 
                </p>
            </div>
        </Link>
    );
};

export default Book;
