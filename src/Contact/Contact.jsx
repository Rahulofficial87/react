import React from "react";
import Navbar from "../Navbar/Navbar";
import Footer from "../Footer/Footer";
const Contact = () => {
  return (
    <>
      <Navbar />
      <section
        id="sidenav"
        className="fixed z-20 bg-red-300 right-0 top-0 transition-all duration-1000"
        style={{ height: "100vh", width: "50%", right: "-50%" }}
      >
        <div className="text-right p-5">
          <p id="closenav" className="inline cursor-pointer">
            X
          </p>
        </div>

        <ul className="gap-5 items-center text-gray-600 flex flex-col">
          <li>
            <a className="hover:underline hover:text-black" href="index.html">
              Home
            </a>
          </li>
          <li>
            <a className="hover:underline hover:text-black" href="product.html">
              Product
            </a>
          </li>
          <li>
            <a className="hover:underline hover:text-black" href="contact.html">
              Contact
            </a>
          </li>
        </ul>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
          <div className="mb-4">
            <div className="mb-6 max-w-3xl text-center sm:text-center md:mx-auto md:mb-12">
              <p className="text-base font-semibold uppercase tracking-wide text-red-300 dark:text-blue-200">
                Contact
              </p>
              <h2 className="font-heading mb-4 font-bold tracking-tight text-gray-900 dark:text-white text-3xl sm:text-5xl">
                Get in Touch
              </h2>
              <p className="mx-auto mt-4 max-w-3xl text-xl text-gray-600 dark:text-slate-400">
                Visit our Garden and be a part of it.
              </p>
            </div>
          </div>

          <div className="flex items-stretch justify-center">
            <div className="grid md:grid-cols-2">
              <div className="h-full pr-6">
                <p className="mt-3 mb-12 text-lg text-gray-600 dark:text-slate-400">
                  🌼 Fresh from Our Garden We grow beautiful flowers and plants
                  with love and care. Bright, fragrant, and full of life —
                  perfect to bring joy to any space.
                </p>

                <ul className="mb-6 md:mb-0">
                  <li className="flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-red-300 text-gray-50">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M9 11a3 3 0 1 0 6 0" />
                        <path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z" />
                      </svg>
                    </div>

                    <div className="ml-4 mb-4">
                      <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                        Our Address
                      </h3>
                      <p className="text-gray-600 dark:text-slate-400">
                        1230 Maecenas Street Donec Road
                      </p>
                      <p className="text-gray-600 dark:text-slate-400">
                        New York, EEUU
                      </p>
                    </div>
                  </li>

                  <li className="flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-red-300 text-gray-50">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M5 4h4l2 5l-2.5 1.5a11 11 0 0 0 5 5l1.5 -2.5l5 2v4a2 2 0 0 1 -2 2a16 16 0 0 1 -15 -15a2 2 0 0 1 2 -2" />
                      </svg>
                    </div>

                    <div className="ml-4 mb-4">
                      <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                        Contact
                      </h3>
                      <p className="text-gray-600 dark:text-slate-400">
                        Mobile: +1 (123) 456-7890
                      </p>
                      <p className="text-gray-600 dark:text-slate-400">
                        Mail: tailnext@gmail.com
                      </p>
                    </div>
                  </li>

                  <li className="flex">
                    <div className="flex h-10 w-10 items-center justify-center rounded bg-red-300 text-gray-50">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        className="h-6 w-6"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth="2"
                      >
                        <path d="M3 12a9 9 0 1 0 18 0" />
                        <path d="M12 7v5l3 3" />
                      </svg>
                    </div>

                    <div className="ml-4 mb-4">
                      <h3 className="mb-2 text-lg font-medium text-gray-900 dark:text-white">
                        Working hours
                      </h3>
                      <p className="text-gray-600 dark:text-slate-400">
                        Monday - Friday: 08:00 - 17:00
                      </p>
                      <p className="text-gray-600 dark:text-slate-400">
                        Saturday & Sunday: 08:00 - 12:00
                      </p>
                    </div>
                  </li>
                </ul>
              </div>

              {/* Form */}
              <div className="card h-fit max-w-6xl p-5 md:p-12" id="form">
                <h2 className="mb-4 text-2xl font-bold dark:text-white">
                  Ready to Get Started?
                </h2>

                <form id="contactForm">
                  <div className="mb-6">
                    <input
                      type="text"
                      id="name"
                      placeholder="Your name"
                      className="mb-2 w-full rounded-md border border-gray-400 py-2 pl-2 pr-4 shadow-md"
                    />

                    <input
                      type="email"
                      id="email"
                      placeholder="Your email address"
                      className="mb-2 w-full rounded-md border border-gray-400 py-2 pl-2 pr-4 shadow-md"
                    />

                    <textarea
                      id="textarea"
                      rows="5"
                      placeholder="Write your message..."
                      className="mb-2 w-full rounded-md border border-gray-400 py-2 pl-2 pr-4 shadow-md"
                    ></textarea>
                  </div>

                  <div className="text-center">
                    <button
                      type="submit"
                      className="w-full bg-black text-white px-6 py-3 font-xl rounded-md"
                    >
                      Send Message
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />  
    </>
  );
};

export default Contact;