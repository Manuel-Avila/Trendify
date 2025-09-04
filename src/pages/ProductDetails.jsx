import StarRating from "../components/ui/StarRating";

import ProductContainer from "../components/products/ProductContainer";
import ProductQuantity from "../components/ui/ProductQuantity";

export default function ProductDetails() {
  const product = {
    id: 1,
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jxjUfuZLYtHxlVIYQ4NIBYIzBc--5TnEDA&s",
    name: "Iphone 16 pro max",
    price: 999,
    rate: 3.92,
  };

  return (
    <>
      <div className="flex flex-col lg:flex-row items-center p-5 m-5 w-10/12 bg-white lg:gap-5">
        <div className="lg:w-7/12">
          <img
            className="w-40 h-50 xs:w-60 xs:h-80 lg:mx-auto lg:w-120 lg:h-110"
            src={product.img}
          />
        </div>
        <div className="flex flex-col mt-3 space-y-2 w-10/12 lg:w-5/12">
          <h1 className="text-2xl font-semibold">{product.name}</h1>
          <StarRating rate={product.rate} />
          <p className="text-3xl">${product.price}</p>
          <div>
            <p className="text-primary-red">Free Returns</p>
            <p className="text-xs text-gray-500">
              You have 30 days from the time you receive it.
            </p>
          </div>
          <div className="flex flex-col items-center gap-3 xs:flex-row ">
            <p>Quantity</p>
            <ProductQuantity />
          </div>
          <button className="button red-button mt-4">Buy Now</button>
          <button className="button red-outline-button">Add to Cart</button>
        </div>
      </div>

      <ProductContainer />
    </>
  );
}
