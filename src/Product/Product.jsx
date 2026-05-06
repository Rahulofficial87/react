import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";

const Product = () => {
  return (
    <>
      <Navbar />

      {/* Our Products */}
      <section className="mt-5">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-6">Our Products</h1>
          <input
            id="search"
            className="border border-black w-4/5 h-10 rounded-xl text-center md:text-left p-3"
            placeholder="Search for a Product.."
          />
        </div>
      </section>

      {/* Images */}
      <section className="m-5 p-4 text-center">
        <div
          id="productContainer"
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
        >
          <div>
            <img
              className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2"
              src="./image/bs1.jpeg"
              alt=""
            />
            <h1>Dragon plant</h1>
            <p>$10</p>
          </div>

          <div>
            <img
              className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2"
              src="./image/bs2.jpeg"
              alt=""
            />
            <h1>Baby Rose plant</h1>
            <p>$20</p>
          </div>

          <div>
            <img
              className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2"
              src="./image/bs3.jpeg"
              alt=""
            />
            <h1>Rose plant</h1>
            <p>$25</p>
          </div>

          <div>
            <img
              className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2"
              src="./image/bs5.jpeg"
              alt=""
            />
            <h1>Rose plant</h1>
            <p>$25</p>
          </div>

          <div>
            <img
              className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2"
              src="./image/bs5.jpeg"
              alt=""
            />
            <h1>Rose plant</h1>
            <p>$20</p>
          </div>

          <div>
            <img
              className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2"
              src="./image/bs6.jpeg"
              alt=""
            />
            <h1>orange Rose plant</h1>
            <p>$30</p>
          </div>

          <div>
            <img
              className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2"
              src="./image/bs7.jpeg"
              alt=""
            />
            <h1>Rose plant</h1>
            <p>$20</p>
          </div>

          <div>
            <img
              className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2"
              src="./image/bs8.jpeg"
              alt=""
            />
            <h1>Baby Rose plant</h1>
            <p>$40</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Product;