import React, { useState } from "react";
import img1 from "../../assets/imgi_1_port1.png";
import img2 from "../../assets/imgi_2_port2.png";
import img3 from "../../assets/imgi_3_port3.png";
export default function Portfolio() {
  const [showLayer, setShowLayer] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);

  function getImg(image) {
    setShowLayer(true);
    setSelectedImage(image);
  }

  function hiddenImg() {
    setShowLayer(false);
    setSelectedImage(null);
  }
  return (
    <>
      {/* seciont porftolio */}
      <section className="relative">
        <div className="flex flex-col mt-20 justify-center items-center">
          <div className="text-center mt-10 text-blueVip">
            <h2 className="text-4xl font-bold uppercase">
              portfolio component
            </h2>
            <div
              className="before:w-25 before:h-1 before:top-1/2 before:left-23 before:bg-blueVip before:absolute
             relative  mb-3 
            after:w-25 after:h-1 after:top-1/2 after:right-23 after:bg-blueVip after:absolute"
            >
              <i className="fas fa-star"></i>
            </div>
          </div>
          <div className="containe mx-auto my-10">
            <div className="flex justify-center flex-wrap gap-4">
              <div
                onClick={() => getImg(img1)}
                className="relative group cursor-pointer"
              >
                <img src={img1} className="w-100 rounded-2xl " alt="" />
                <div className="bg-greenVip absolute inset-0 flex justify-center items-center opacity-0 rounded-2xl group-hover:opacity-90 transition-all duration-500">
                  <i className="fas fa-plus fa-7x text-white"></i>
                </div>
              </div>
              <div
                onClick={() => getImg(img2)}
                className="relative group cursor-pointer"
              >
                <img src={img2} className="w-100 rounded-2xl " alt="" />
                <div className="bg-greenVip absolute inset-0 flex justify-center items-center opacity-0 rounded-2xl group-hover:opacity-90 transition-all duration-500">
                  <i className="fas fa-plus fa-7x text-white"></i>
                </div>
              </div>
              <div
                onClick={() => getImg(img3)}
                className="relative group cursor-pointer"
              >
                <img src={img3} className="w-100 rounded-2xl " alt="" />
                <div className="bg-greenVip absolute inset-0 flex justify-center items-center opacity-0 rounded-2xl group-hover:opacity-90 transition-all duration-500">
                  <i className="fas fa-plus fa-7x text-white"></i>
                </div>
              </div>
              <div
                onClick={() => getImg(img1)}
                className="relative group cursor-pointer"
              >
                <img src={img1} className="w-100 rounded-2xl " alt="" />
                <div className="bg-greenVip absolute inset-0 flex justify-center items-center opacity-0 rounded-2xl group-hover:opacity-90 transition-all duration-500">
                  <i className="fas fa-plus fa-7x text-white"></i>
                </div>
              </div>
              <div
                onClick={() => getImg(img2)}
                className="relative group cursor-pointer"
              >
                <img src={img2} className="w-100 rounded-2xl " alt="" />
                <div className="bg-greenVip absolute inset-0 flex justify-center items-center opacity-0 rounded-2xl group-hover:opacity-90 transition-all duration-500">
                  <i className="fas fa-plus fa-7x text-white"></i>
                </div>
              </div>
              <div
                onClick={() => getImg(img3)}
                className="relative group cursor-pointer"
              >
                <img src={img3} className="w-100 rounded-2xl " alt="" />
                <div className="bg-greenVip absolute inset-0 flex justify-center items-center opacity-0 rounded-2xl group-hover:opacity-90 transition-all duration-500">
                  <i className="fas fa-plus fa-7x text-white"></i>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div
          onClick={hiddenImg}
          className={`fixed inset-0  bg-layer ${
            showLayer ? "flex" : "hidden"
          }  justify-center items-center`}
        >
          <div className="sm:w-2/3 flex justify-center ">
            {selectedImage && (
              <img
                src={selectedImage}
                className="w-100 sm:w-150 rounded-3xl "
                alt="img"
              />
            )}
          </div>
        </div>
      </section>
    </>
  );
}
