import React from "react";

export default function About() {
  return (
    <>
      <section className=" bg-greenVip">
        <div className="container mx-auto">
          <div className="flex flex-col items-center justify-center min-h-screen text-white">
            {/* header name page */}
            <div className="text-center">
              <h2 className="uppercase font-bold text-4xl my-3">
                about component
              </h2>
              <div
                className="before:w-25 before:h-1 before:top-1/2 before:left-15 before:bg-white before:absolute
             relative  mb-3
            after:w-25 after:h-1 after:top-1/2 after:right-15 after:bg-white after:absolute"
              >
                <i className="fas fa-star"></i>
              </div>
            </div>
            {/* page paragraph */}
            <div className="flex flex-wrap p-5">
              <p className="p-5  md:w-1/2"> 
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
              <p className="p-5  md:w-1/2">
                Freelancer is a free bootstrap theme created by Route. The
                download includes the complete source files including HTML, CSS,
                and JavaScript as well as optional SASS stylesheets for easy
                customization.
              </p>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
