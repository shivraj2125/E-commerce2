import React from "react";
import Mencategroy from "../assets/images/Mencategroy.png";
import Womancategroy from "../assets/images/Womancategroy.png";
import Kidscategroy from "../assets/images/Kidscategroy.png";

const CategorySection = () => {
  const Categorise = [
    {
      title: "Men",
      imageUrl: Mencategroy,
    },
    {
      title: "Women",
      imageUrl: Womancategroy,
    },
    {
      title: "Kids",
      imageUrl: Kidscategroy,
    },
  ];

  return (
    <div className="container mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 ">
      {Categorise.map((category, index) => (
        <div
          key={index}
          className="relative h-64 transform transition duration-300 hover:scale-105 cousor-pointer "
        >
          <img
            src={category.imageUrl}
            alt={category.title}
            className="w-full h-full object-cover rounded-lg shadow-md"
          />
          <div className="absolute top-20 left-12">
            <p className="text-xl font-bold">{category.title}</p>
            <p className="text-gray-600">View All</p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default CategorySection;
