import { useState } from "react";
import { FaMinus, FaPlus } from "react-icons/fa";

export default function ProductQuantity() {
  const [quantity, setQuantity] = useState(1);

  const increaseQuantity = () => {
    setQuantity((prev) => prev + 1);
  };

  const decreaseQuantity = () => {
    setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  };

  return (
    <div className="flex items-center  bg-gray-200 rounded-full">
      <button
        onClick={decreaseQuantity}
        className="hover:bg-gray-300 rounded-full w-8 h-6 xs:w-12 xs:h-8"
      >
        <FaMinus className="mx-auto size-2 xs:size-3" />
      </button>
      <span className="mx-2">{quantity}</span>
      <button
        onClick={increaseQuantity}
        className="hover:bg-gray-300 rounded-full w-8 h-6 xs:w-12 xs:h-8"
      >
        <FaPlus className="mx-auto size-2 xs:size-3" />
      </button>
    </div>
  );
}
