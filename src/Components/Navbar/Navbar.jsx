import React, { useState } from "react";
import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <nav className="bg-blueVip text-white py-6  px-4 fixed top-0 left-0 right-0 z-1">
        <div className="container mx-auto flex justify-between items-center uppercase ">
          <h2 className="text-2xl lg:text-3xl font-bold">
            <Link to={"/"}>Start Framework</Link>
          </h2>
          <div>
            <ul className="hidden lg:flex gap-10  ">
              <li>
                <NavLink
                  to={"/about"}
                  className={({ isActive }) => (isActive ? "btn" : "")}
                >
                  About
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={"/portfolio"}
                  className={({ isActive }) => (isActive ? "btn" : "")}
                >
                  Portfolio
                </NavLink>
              </li>
              <li>
                <NavLink
                  to={"/contact"}
                  className={({ isActive }) => (isActive ? "btn" : "")}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
            <div onClick={() => setOpen(!open)}>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={1.5}
                stroke="currentColor"
                className="size-7 cursor-pointer lg:hidden"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              </svg>
            </div>
          </div>
        </div>
        {open ? (
          <div>
            <ul className="space-y-5 mt-4 lg:hidden transition-all duration-1000">
              <li className="focus:bg-greenVip ">
                <NavLink
                  to={"/about"}
                  className={({ isActive }) => (isActive ? "btn" : "")}
                >
                  About
                </NavLink>
              </li>
              <li className="focus:bg-greenVip">
                <NavLink
                  to={"/portfolio"}
                  className={({ isActive }) => (isActive ? "btn" : "")}
                >
                  Portfolio
                </NavLink>
              </li>
              <li className="focus:bg-greenVip">
                <NavLink
                  to={"/contact"}
                  className={({ isActive }) => (isActive ? "btn" : "")}
                >
                  Contact
                </NavLink>
              </li>
            </ul>
          </div>
        ) : (
          ""
        )}
      </nav>
    </>
  );
}
