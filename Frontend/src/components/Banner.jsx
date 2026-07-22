import React from "react";
import banner from "../../public/Banner.jpg";

const Banner = () => {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto md:px-20 px-4 flex flex-col md:flex-row my-10">
        <div className="w-full order-2 md:order-1 md:w-1/2 mt-12 md:mt-30">
          <div className="space-y-10">
            <h1 className="text-4xl font-bold ">
              Hello, welcome here to learn something{" "}
              <span className="text-pink-500"> new everyday!!!</span>
            </h1>
            <p className="text-xl">
              Lorem ipsum dolor sit amet consectetur adipisicing elit.
              Accusantium esse officiis aperiam minus alias consequatur totam
              labore. Veritatis, aspernatur minus.
            </p>

            <label className="input outline-none">
              <svg
                className="h-[1em] opacity-50"
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 24 24">
                <g
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  strokeWidth="2.5"
                  fill="none"
                  stroke="currentColor">
                  <circle cx="11" cy="11" r="8"></circle>
                  <path d="m21 21-4.3-4.3"></path>
                </g>
              </svg>
              <input
                type="search"
                className="grow"
                placeholder="Enter your email"
              />
              <kbd className="">✉</kbd>
            </label>
          </div>
          <button className="btn btn-secondary mt-6">Secondary</button>
        </div>
        <div className="w-full order-1 md:w-1/2">
          <img src={banner} className="h-92 w-92 flex mt-15 ml-15" alt="" />
        </div>
      </div>
    </>
  );
};

export default Banner;
