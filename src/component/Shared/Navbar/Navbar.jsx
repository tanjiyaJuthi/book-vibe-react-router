import { Link, NavLink } from "react-router";

const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink
          to={"/"}
          className={({ isActive }) =>
            `text-[#131313]/80 text-[18px] mr-1 ${isActive ? "text-[#23BE0A] border border-[#23BE0A]" : ""}`
          }
        >
          Home
        </NavLink>
      </li>
      <li>
        <NavLink
          to={"/books"}
          className={({ isActive }) =>
            `text-[#131313]/80 text-[18px] mr-1 ${isActive ? "text-[#23BE0A] border border-[#23BE0A]" : ""}`
          }
        >
          Listed Books
        </NavLink>
      </li>
      <li>
        <NavLink
          to={"/pages"}
          className={({ isActive }) =>
            `text-[#131313]/80 text-[18px] mr-1 ${isActive ? "text-[#23BE0A] border border-[#23BE0A]" : ""}`
          }
        >
          Pages to Read
        </NavLink>
      </li>
    </>
  );

  return (
    <nav className="navbar-container mx-4 lg:my-0">
      <div className="navbar max-w-7xl mx-auto">
        <div className="navbar-start">
          <div className="dropdown">
            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                {" "}
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h8m-8 6h16"
                />{" "}
              </svg>
            </div>
            <ul
              tabIndex="-1"
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              {links}
            </ul>
          </div>
          <h2 className="text-xl font-bold">
            <Link to="/">Book Vibe</Link>
          </h2>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">{links}</ul>
        </div>
        <div className="navbar-end gap-4">
          <Link className="btn bg-[#23BE0A] text-white text-[18px] font-normal" to="/sign-in">
            Sign In
          </Link>
          <Link className="btn bg-[#59C6D2] text-white text-[18px] font-normal" to="sign-up">
            Sign Up
          </Link>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
