import { Link } from "react-router";

const ListedBookList = ({book}) => {
    return (
        <div className="border border-gray-200 p-6 rounded-2xl flex flex-col lg:flex-row items-center gap-6 mx-3 mb-3 lg:mx-0 lg:mb-10">
            <div className="flex-1">
                <img src={book.image} alt={book.bookName} className="h-55 w-full object-contain p-4 bg-gray-100 rounded-2xl" />
            </div>

            <div className="flex-4">
                <h4 className="font-bold text-[24px]">{book.bookName}</h4>
                <p className="work-sans-font font-medium">By: {book.author}</p>

                <div className="flex flex-col lg:flex-row lg:gap-20 ">
                    <p className="work-sans-font">
                        Tag:
                        {book.tags.map(tag => (
                            <span key={tag} className="inline-block mr-2 bg-[#23BE0A]/5 py-1 px-4 rounded-4xl text-[#23BE0A] work-sans-font">
                                {tag}
                            </span>
                        ))}
                    </p>

                    <p className="">Year of Publishing: {book.yearOfPublishing}</p>
                </div>

                <div className="flex flex-col lg:flex-row lg:gap-20 ">
                    <p>Publisher: {book.publisher}</p>

                    <p className="">Page: {book.totalPages}</p>
                </div>

                <div className="divider"></div>

                <div className="flex gap-4 items-center">
                    <p className="bg-[#328EFF]/15 text-[#328EFF] rounded-4xl py-2 px-4">Category: {book.category}</p>
                    
                    <p className="bg-orange-50 text-orange-400 rounded-4xl py-2 px-4">Rating: {book.rating}</p>

                    <Link to={`/books/${book.bookId}`} className="bg-[#23BE0A] text-white rounded-4xl py-2 px-4">View Details</Link>
                </div>
            </div>
        </div>
    );
};

export default ListedBookList;