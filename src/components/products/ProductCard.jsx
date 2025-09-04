import { FaStar } from "react-icons/fa";
import { CiHeart, CiShoppingCart } from "react-icons/ci";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  return (
    <div className=" bg-white relative p-3 text-gray-700 w-1/2 xs:w-1/3 max-w-60 md:w-1/4 lg:w-1/5 xl:w-1/6 cursor-pointer group">
      <div className="absolute right-2 text-2xl invisible group-hover:visible">
        <CiHeart className="product-card-icon" />
        <CiShoppingCart className="product-card-icon" />
      </div>
      <Link to={`/product/${product.id}`}>
        <img src={product.img} className="mx-auto w-32 h-40 rounded-xl" />
        <div className="mt-2">
          <h4 className="group-hover:text-primary-red">{product.name}</h4>
          <p className="text-2xl text-black">${product.price}</p>
        </div>
        <div>
          <span className="flex items-center">
            <FaStar className="text-primary-red mr-2" /> {product.rate}
          </span>
        </div>
      </Link>
    </div>
  );
}
