import React from "react";
import { FaHeadset, FaLock, FaTag, FaMoneyBillWave, FaShippingFast } from "react-icons/fa";

const InfoSec = () => {
  const infoItems = [
    {
      icon: <FaShippingFast className="text-red-600 text-3xl" />,
      title: "Free Shipping",
      description: "Get your order delivered with no extra cost",
    },
    {
      icon: <FaHeadset className="text-red-600 text-3xl" />,
      title: "Support 24/7",
      description: "We are here to assist you anytime",
    },
    {
      icon: <FaMoneyBillWave className="text-red-600 text-3xl" />,
      title: "100% Money Back",
      description: "Full refund if you are not satisfied",
    },
    {
      icon: <FaLock className="text-red-600 text-3xl" />,
      title: "Payment Secure",
      description: "Your payment information is safe with us",
    },
    {
      icon: <FaTag className="text-red-600 text-3xl" />,
      title: "Discount",
      description: "Enjoy the best prices on our products",
    },
  ];

  return (
    <div className="bg-white pb-8 pt-12">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
        {infoItems.map((item, index) => {
          return (
            <div
              key={index}
              className="flex flex-col items-center text-center p-4 rounded-lg shadow transform transition duration-300 hover:scale-105 cursor-pointer"
            >
              {item.icon}
              <h3 className="mt-4 text-xl font-semibold">{item.title}</h3>
              <p className="mt-2 text-gray-600">{item.description}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InfoSec;
