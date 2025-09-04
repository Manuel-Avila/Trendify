import ProductQuantity from "./../ui/ProductQuantity";

export default function ShoppingCartProduct({ product }) {
  return (
    <div className="flex items-start gap-4">
      <input type="checkbox" />
      <img src={product.img} alt={product.name} className="size-20" />
      <div className="flex-1">
        <h2 className="font-semibold">{product.name}</h2>
        <button className="text-primary-red cursor-pointer">Delete</button>

        <div className="flex flex-col justify-between items-start xs:flex-row xs:items-center mt-4 gap-2">
          <ProductQuantity />
          <p className="text-xl">${product.price}</p>
        </div>
      </div>
    </div>
  );
}
