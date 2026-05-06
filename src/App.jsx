import Home from './Home/Home'
import Product from './Product/Product'
import Contact from './Contact/Contact'
import { BrowserRouter, Routes, Route } from "react-router-dom";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        
        <Route path="/" element={<Home />} />
        <Route path="/product" element={<Product />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App



// import Home from './Home/Home'
// import Product from './Product/Product'
// import Contact from './Contact/Contact'



// function App() {
//   return (
//     <>
//       <Contact/>
//       <Home/>
//       <Product/>
//     </>

//   )
// }

// export default App