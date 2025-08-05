import React from "react";
import hero from "../../assets/hero.svg";
export default function Home() {
  return (
    <>
      {/* start section home */}
      <section>
        <div className="flex flex-col items-center justify-center bg-greenVip min-h-screen text-white text-center">
          <img src={hero} className= "w-55 " alt="" />
          <div>
            <h2 className="uppercase font-bold text-4xl my-3">
              start Framework
            </h2>
            {/* class star */}
            <div
              className="before:w-25 before:h-1 before:top-1/2 before:left-15 before:bg-white before:absolute
             relative  mb-3
            after:w-25 after:h-1 after:top-1/2 after:right-15 after:bg-white after:absolute"
            >
              <i className="fas fa-star"></i>
            </div>
            <p>Graphic Artist - Web Designer - Illustrator </p>
          </div>
        </div>
      </section>
    </>
  );
}
