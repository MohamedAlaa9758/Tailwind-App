import React from "react";

export default function Contact() {
  return (
    <>
      {/* section contact */}
      <section className=" mt-30">
        <div className="flex flex-col justify-center items-center text-blueVip">
          <h2 className="text-4xl uppercase font-bold">conatct section</h2>
          <div
            className="before:w-25 before:h-1 before:top-1/2 before:left-10 before:bg-blueVip before:absolute
             relative  mb-3
            after:w-25 after:h-1 after:top-1/2 after:right-10 after:bg-blueVip after:absolute"
          >
            <i className="fas fa-star "></i>
          </div>
        </div>
        <div className="container mx-auto mt-10">
          <div className="flex flex-col items-center px-2">
            <input
              type="text"
              placeholder="userName"
              className="border-b border-gray-300 w-full md:w-1/2 py-2 my-5 "
            />
            <input
              type="number"
              placeholder="userAge"
              className="border-b border-gray-300 w-full md:w-1/2 py-2 my-5"
            />
            <input
              type="email"
              placeholder="userEmail"
              className="border-b border-gray-300 w-full md:w-1/2 py-2 my-5"
            />
            <input
              type="password"
              placeholder="userPassword"
              className="border-b border-gray-300 w-full md:w-1/2 py-2 my-5"
            />
            <div className="  me-auto md:me-0 md:w-1/2 mb-7 ">
              <button className="btn  hover:bg-emerald-400">
                send massage
              </button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
