import { FaStar } from "react-icons/fa";
import { FaRegStar, FaRegStarHalfStroke } from "react-icons/fa6";

export default function StarRating({ rate }) {
  const validRate = Math.min(Math.max(rate, 0), 5);
  const fullStars = Math.floor(validRate);
  const halfStar = validRate - fullStars >= 0.5;
  const emptyStars = 5 - fullStars - (halfStar ? 1 : 0);

  return (
    <div className="flex text-primary-red">
      {[...Array(fullStars)].map((value, index) => (
        <FaStar key={index} className="size-5" />
      ))}
      {halfStar && <FaRegStarHalfStroke className="size-5" />}
      {[...Array(emptyStars)].map((value, index) => (
        <FaRegStar key={index} className="size-5" />
      ))}
    </div>
  );
}
