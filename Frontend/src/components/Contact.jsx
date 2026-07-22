import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";

const Contact = () => {
  return (
    <div>
      <Navbar />
      <div className="min-h-screen">
        <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
          <div className="mt-25 items-center justify-center text-center text-2xl font-bold">
            Contact Us
          </div>
          <div className=" md:ml-40 mt-3 border p-5 grid w-full md:w-2/3 rounded bg-red-50">
            <span>Name</span>
            <input
              type="text"
              placeholder="Enter your name"
              className="border p-1 rounded w-80 bg-white"
            />
            <br />
            <span>Email</span>
            <input
              type="email"
              placeholder="Email address"
              className="border p-1 rounded w-80 bg-white"
            />
            <br />
            <span>Message</span>
            <textarea className="textarea" placeholder="Bio"></textarea>
          </div>
          <div className=" md:ml-50 mt-3 ">
            <button className="btn btn-primary">Primary</button>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Contact;
