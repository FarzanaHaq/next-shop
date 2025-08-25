import React from "react";
import { auth } from "../auth";
import { doLogout } from "../app/actions";
import Link from "next/link";
import Image from "next/image";

const Header = async () => {
  const session = await auth();
  return (
    <div>
      <div className="navbar bg-base-100 px-25">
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
              tabIndex={0}
              className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
            >
              <li>
                <a>Item 1</a>
              </li>

              <li>
                <a>Item 3</a>
              </li>
            </ul>
          </div>
          <a className="text-[25px] font-[700]">ShopToday</a>
        </div>
        <div className="navbar-center hidden lg:flex">
          <ul className="menu menu-horizontal px-1">
            <li>
              <Link className="text-[16px] font-[600]"
                href={"/"}
              >
                Home
              </Link>
            </li>
            <li>
              <Link className="text-[16px] font-[600]" href={"/products"}>Products</Link>
            </li>
            <li>
              <Link className="text-[16px] font-[600]" href={"/dashboard/add-product"}>Add Product</Link>
            </li>
          </ul>
        </div>
        <div className="navbar-end">
          <ul className="menu menu-horizontal px-1">
            {session ? (
              <>
                <li>
                  <Image
                    alt="Tailwind CSS Navbar component"
                    src={session?.user?.image}
                    width={60}
                    height={60}
                    className="mt-0.5 border-1 border-full rounded-full"
                  />
                </li>
                <li>
                  <form action={doLogout}>
                    <button
                      className="btn px-6 py-2 text-[16px] font-[600] bg-[#006D77] text-white"
                      type="submit"
                    >
                      Logout
                    </button>
                  </form>
                </li>
              </>
            ) : (
              <>
                <li>
                  <Link
                    href={"/login"}
                    className="btn px-6 py-2 text-[16px] font-[600] bg-[#006D77] text-white"
                  >
                    Login
                  </Link>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Header;
