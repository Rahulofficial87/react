import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";


const Home = () => {
  return (
    <>
         <Navbar/>     

      {/* Header Section */}
      <section className="bg-red-200 p-4 flex justify-center">
        <div>
          <p className="mb-4 mt-5">
            We offer you a beautiful collection of fresh flowers, handpicked and
            arranged with love, for every special moment.
          </p>
          <h2 className="font-bold text-3xl mb-4">
            Plants for your Inner Voice
          </h2>

          <div className="mb-4">
            <button
              className="bg-black rounded p-2 text-white"
              id="shopbtn"
            >
              ShopNow
            </button>
            <button className="border border-black rounded p-2 ml-2">
              Watch Video
            </button>
          </div>

          <p className="mb-5">12k+ Plant species | 1000+Clients</p>
        </div>

        <div className="hidden md:block">
          <img
            className="w-70 h-60 ml-6 rounded shadow-2xl"
            src="./image/img1.jpeg"
            alt=""
          />
        </div>
      </section>

      {/* About */}
      <section className="text-center">
        <div>
          <h1 className="font-bold text-2xl mt-5">About us</h1>
          <p>
            this site for thos who admire the beauty and harmony of nature.
          </p>
        </div>

        <div className="md:flex">
          {/* Card 1 */}
          <div className="border border-black p-4 m-6 shadow-xl bg-red-200 rounded-xl">
            <svg
              className="h-16 inline"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path d="M9 12h3.75M9 15h3.75M9 18h3.75m3 .75H18a2.25 2.25 0 0 0 2.25-2.25V6.108c0-1.135-.845-2.098-1.976-2.192..." />
            </svg>
            <h2 className="mb-5 text-2xl">Large Assortmenet</h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          {/* Card 2 */}
          <div className="border border-black p-4 m-6 shadow-xl bg-red-200 rounded-xl">
            <svg
              className="h-16 inline"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path d="M15.59 14.37a6 6 0 0 1-5.84 7.38..." />
            </svg>
            <h2 className="mb-5 text-2xl">Free and Fast Shipping</h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            </p>
          </div>

          {/* Card 3 */}
          <div className="border border-black p-4 m-6 shadow-xl bg-red-200 rounded-xl">
            <svg
              className="h-16 inline"
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth="1.5"
              stroke="currentColor"
            >
              <path d="M12 20.25c4.97 0 9-3.694..." />
            </svg>
            <h2 className="mb-5 text-2xl">24/7 Service</h2>
            <p>
              Lorem ipsum, dolor sit amet consectetur adipisicing elit.
            </p>
          </div>
        </div>
      </section>

      {/* Best Seller */}
      <section className="p-4 text-center">
        <h1 className="text-3xl font-bold mb-5">Best Seller</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <img className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2" src="./image/bs1.jpeg" alt="" />
            <h1>Dragon plant</h1>
            <p>$10</p>
          </div>

          <div>
            <img className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2" src="./image/bs2.jpeg" alt="" />
            <h1>Baby Rose plant</h1>
            <p>$20</p>
          </div>

          <div>
            <img className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2" src="./image/bs3.jpeg" alt="" />
            <h1>Rose plant</h1>
            <p>$25</p>
          </div>

          <div>
            <img className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2" src="./image/bs5.jpeg" alt="" />
            <h1>Rose plant</h1>
            <p>$25</p>
          </div>

          <div>
            <img className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2" src="./image/bs5.jpeg" alt="" />
            <h1>Rose plant</h1>
            <p>$20</p>
          </div>

          <div>
            <img className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2" src="./image/bs6.jpeg" alt="" />
            <h1>orange Rose plant</h1>
            <p>$30</p>
          </div>

          <div>
            <img className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2" src="./image/bs7.jpeg" alt="" />
            <h1>Rose plant</h1>
            <p>$20</p>
          </div>

          <div>
            <img className="h-60 w-60 rounded-xl inline hover:shadow-xl transform hover:-translate-y-2" src="./image/bs8.jpeg" alt="" />
            <h1>Baby Rose plant</h1>
            <p>$40</p>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="text-center">
        <h1 className="text-3xl font-bold">Customer Reviews</h1>

        <div className="p-10 md:p-16 flex flex-col">
          <div className="bg-red-500 p-4 rounded-xl mb-4">
            Lorem ipsum... <span className="text-gray-300 ml-4 text-xl">Zara Zayn</span>
          </div>

          <div className="bg-red-500 p-4 rounded-xl mb-4">
            Lorem ipsum... <span className="text-gray-300 ml-4 text-xl">lilly goldberg</span>
          </div>

          <div className="bg-red-500 p-4 rounded-xl mb-4">
            Lorem ipsum... <span className="text-gray-300 ml-4 text-xl">Ajay</span>
          </div>

          <h1 className="text-3xl font-bold mb-4 mt-5">
            Join Our News Letter
          </h1>

          <p className="mb-4">
            Signup for our email newspaper to get exclusive discounts.
          </p>

          <div className="text-center place-items-center grid grid-rows-2">
            <input
              className="rounded-xl w-4/5 h-10 mb-5 border border-black text-center"
              placeholder="enter your email"
            />
            <button className="bg-black text-white p-4 rounded-xl mb-5 w-24">
              Subscribe
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
};

export default Home;