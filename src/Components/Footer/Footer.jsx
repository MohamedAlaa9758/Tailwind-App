import React from "react";

export default function Footer() {
  return (
    <>
      {/* section footer */}
      <footer>
        <div className="bg-blueVip text-white">
          <div className="container mx-auto">
            <div className="flex flex-wrap text-center py-20">
              <div className="w-screen  md:w-1/3 p-4 md:p-2 ">
                <h3 className="text-2xl font-bold mb-4">LOCATION</h3>
                <p className="mb-2">2215 John Daniel Drive</p>
                <p>Clark, MO 65243</p>
              </div>
              <div className="w-screen md:w-1/3 p-4 md:p-2 ">
                <h3 className="text-2xl font-bold mb-4">AROUND THE WEB</h3>
                <div className="flex gap-4 justify-center">
                  <div className="border size-8 rounded-full flex justify-center items-center">
                    <a href=" https://www.facebook.com/" target="_blank">
                      <i className="fab fa-facebook text-white"></i>
                    </a>
                  </div>
                  <div className="border size-8 rounded-full flex justify-center items-center">
                    <a href=" https://www.x.com/" target="_blank">
                      <i className="fab fa-x-twitter text-white"></i>
                    </a>
                  </div>
                  <div className="border size-8 rounded-full flex justify-center items-center">
                    <a href=" https://www.linkedin.com/" target="_blank">
                      <i className="fab fa-linkedin-in text-white"></i>
                    </a>
                  </div>
                  <div className="border size-8 rounded-full flex justify-center items-center">
                    <a href=" https://www.google.com/" target="_blank">
                      <i className="fab fa-google text-white"></i>
                    </a>
                  </div>
                </div>
              </div>
              <div className="w-screen md:w-1/3 p-4 md:p-2 ">
                <h3 className="text-2xl font-bold mb-4">ABOUT FREELANCER</h3>
                <p>
                  Freelance is a free to use, licensed Bootstrap theme created
                  by Route
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="bg-[#1A252F] text-white text-center py-3">
          <p>Copyright © Your Website 2021</p>
        </div>
      </footer>
    </>
  );
}
