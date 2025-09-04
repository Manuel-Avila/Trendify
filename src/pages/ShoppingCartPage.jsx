import { useState } from "react";
import ShoppingCartProduct from "../components/products/ShoppingCartProduct";

export default function ShoppingCartPage() {
  const products = [
    {
      id: 1,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jxjUfuZLYtHxlVIYQ4NIBYIzBc--5TnEDA&s",
      name: "Iphone 16 pro max",
      price: 999,
      rate: 4.92,
    },
  ];

  const [currentTotal, setCurrentTotal] = useState(25);
  const freeShippingGoal = 50;

  const progressPercent = Math.min(
    (currentTotal / freeShippingGoal) * 100,
    100
  );

  return (
    <div className="flex flex-col lg:flex-row items-center lg:justify-center lg:items-start lg:gap-5 w-10/12">
      <div className="bg-white mt-4 p-4 w-full h-[65vh] lg:h-[80vh] lg:w-8/12">
        <h1 className="text-xl font-bold">Shopping Cart</h1>
        <div className="mt-4 p-4 space-y-4 h-10/12 overflow-y-auto scroll-custom">
          {products.map((product) => (
            <ShoppingCartProduct key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-4 lg:mt-8">
          <p className="text-sm mb-1">
            ${currentTotal} / ${freeShippingGoal} para envío gratis
          </p>
          <div className="w-full h-2 bg-gray-200 rounded-full">
            <div
              className={`h-2 rounded-full transition-all duration-300 ${
                progressPercent === 100 ? "bg-green-500" : "bg-primary-red"
              }`}
              style={{ width: `${progressPercent}%` }}
            ></div>
          </div>
        </div>
      </div>

      <div className="flex flex-col justify-center mt-4 p-4 w-full lg:w-4/12 bg-white">
        <h2 className="text-xl font-bold">Order Summary</h2>
        <div className="flex justify-between mt-2">
          <p className="text-base">Tax</p>
          <p className="text-base">$8.00</p>
        </div>
        <div className="flex justify-between">
          <p className="text-base">Shipping</p>
          <p className="text-base">$10.00</p>
        </div>
        <div className="flex justify-between mt-2">
          <p className="text-xl font-bold">Total</p>
          <p className="text-xl font-bold">$8,493</p>
        </div>
        <button className="mt-4 button red-button">Proceed to Checkout</button>
      </div>
    </div>
  );
}
