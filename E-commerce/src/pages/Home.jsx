// import React, { useEffect } from "react";
// import { Categorise, mockData } from "../assets/mockData";
// import Hero from "../assets/images/HeroImage.png";
// import InfoSec from "../Components/InfoSec";
// import CategorySection from "../Components/CategorySection";
// import { setProducts } from "../redux/productSlice";
// import { useDispatch, useSelector } from "react-redux";
// const Home = () => {
//   const dispatch= useDispatch();
//   const products=useSelector(state=> state.product)
// useEffect(() => {
//   dispatch(setProducts(mockData));
// }, [dispatch]);

//   return (
//     <div className="bg-white mt-2 px-4 md:px-14 lg:px-22">
//       <div className="container mx-auto py-4 flex flex-col md:flex-row space-x-2">
//         <div className="w-full md:w-3/12">
//           <div className="bg-red-600 text-white text-xs font-bold px-2 py-2.5">
//             Shop by Categorise
//           </div>
//           <ul className="space-y-4 bg-gray-100 p-3 border">
//             {Categorise.map((category, index) => {
//               return (
//                 <li
//                   key={index}
//                   className="flex items-center text-sm font-medium"
//                 >
//                   <div className="w-2 h-2 border-red-500 border rounded-full mr-2"></div>
//                   {category}
//                 </li>
//               );
//             })}
//           </ul>
//         </div>

//         <div className="w-full md:w-9/12 mt-8 md:mt-0 h-96 relative">
//   <img src={Hero} alt="" className="h-full w-full" />

//   <div className="absolute top-16 left-8">
//     <p className="text-gray-600 mb-4 hidden md:block">Code with Lucky</p>
//     <h2 className="text-3xl font-bold hidden md:block">WELCOME TO E-SHOP</h2>
//     <p className="text-xl mt-2.5 font-bold text-gray-800 hidden md:block">
//       MILLIONS + PRODUCTS
//     </p>
//     <button className="bg-red-500 px-8 py-1.5 text-white mt-4 hover:bg-red-700 transform transition duration-300 hover:scale-105">
//       SHOP NOW
//     </button>
//   </div>
// </div>





//         {/* <div className="w-full md:w-9/12 mt-8 md:mt-0 h-96 relative">
//           <img src={Hero} alt="" className="h-full w-full " />

//           <div className="absolute top-16 left-8">
//             <p className="text-gray-600 mb-4">Code with Lucky</p>
//             <h2 className="text-3xl font-bold">WELCOME TO E-SHOP</h2>
//             <p className="text-xl mt-2.5 font-bold text-gray-800">
//               MILLIONS + PRODUCTS
//             </p>
//             <button className="bg-red-500 px-8 py-1.5 text-white mt-4 hover:bg-red-700 transform transition duration-300 hover:scale-105">
//               SHOP NOW
//             </button>
//           </div>
//         </div> */}
//       </div>
//       <InfoSec/>
//       <CategorySection/>

//       <div>
//   <h2>Top Products</h2>
//   <div>
//     {products && products.slice(0, 5).map((product) => (
//       <div key={product.id}>{product.title}</div>
//     ))}
//   </div>
// </div>
  
//     </div>
//   );
// };

// export default Home;


import React, { useEffect } from "react";
import { Categorise, mockData } from "../assets/mockData";
import Hero from "../assets/images/HeroImage.png";
import InfoSec from "../Components/InfoSec";
import CategorySection from "../Components/CategorySection";
import { setProducts } from "../redux/productSlice";
import { useDispatch, useSelector } from "react-redux";
import ProductCart from "../Components/ProductCart";
import Shop from "./Shop";

const Home = () => {
  const dispatch = useDispatch();
  const products = useSelector((state) => state.product);

  useEffect(() => {
    dispatch(setProducts(mockData));
  }, []);

  return (
    <div>
    <div className="bg-white mt-2 px-4 md:px-14 lg:px-22">
      <div className="container mx-auto py-4 flex flex-col md:flex-row space-x-2">
        <div className="w-full md:w-3/12">
          <div className="bg-red-600 text-white text-xs font-bold px-2 py-2.5">
            Shop by Categorise
          </div>
          <ul className="space-y-4 bg-gray-100 p-3 border">
            {Categorise.map((category, index) => (
              <li
                key={index}
                className="flex items-center text-sm font-medium"
              >
                <div className="w-2 h-2 border-red-500 border rounded-full mr-2"></div>
                {category}
              </li>
            ))}
          </ul>
        </div>

        <div className="w-full md:w-9/12 mt-8 md:mt-0 h-96 relative">
          <img src={Hero} alt="" className="h-full w-full" />
          <div className="absolute top-16 left-8">
            <p className="text-gray-600 mb-4 hidden md:block">Code with Lucky</p>
            <h2 className="text-3xl font-bold hidden md:block">WELCOME TO E-SHOP</h2>
            <p className="text-xl mt-2.5 font-bold text-gray-800 hidden md:block">
              MILLIONS + PRODUCTS
            </p>
            <button className="bg-red-500 px-8 py-1.5 text-white mt-4 hover:bg-red-700 transform transition duration-300 hover:scale-105">
              SHOP NOW
            </button>
          </div>
        </div>
      </div>

      <InfoSec />
      <CategorySection />

      <div className="container mx-auto py-12">
        <h2 className="text-2xl font-bold mb-6 text-center">Top Products</h2>
        <div className="grid grid-cols-1 sm:grid-cole-2 md:grid-cols-4 lg:grid-cols-5 gap-6 cursor-pointer">
          {products . products.slice(0,5).map(((product,id) => (
           <ProductCart key={product.id}  product={product}/>
          )))}
        </div>
      </div>
      
    </div>
    <Shop/>
    </div>
  );
};

export default Home;


