import ProductCard from "./ProductCard";

export default function ProductContainer() {
  const products = [
    {
      id: 1,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jxjUfuZLYtHxlVIYQ4NIBYIzBc--5TnEDA&s",
      name: "Iphone 16 pro max",
      price: 999,
      rate: 4.92,
    },
    {
      id: 2,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jxjUfuZLYtHxlVIYQ4NIBYIzBc--5TnEDA&s",
      name: "Samsung galaxy",
      price: 1299,
      rate: 4.02,
    },
    {
      id: 3,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jxjUfuZLYtHxlVIYQ4NIBYIzBc--5TnEDA&s",
      name: "Samsung galaxy",
      price: 1299,
      rate: 4.02,
    },
    {
      id: 4,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jxjUfuZLYtHxlVIYQ4NIBYIzBc--5TnEDA&s",
      name: "Samsung galaxy",
      price: 1299,
      rate: 4.02,
    },
    {
      id: 5,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jxjUfuZLYtHxlVIYQ4NIBYIzBc--5TnEDA&s",
      name: "Samsung galaxy",
      price: 1299,
      rate: 4.02,
    },
    {
      id: 6,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jxjUfuZLYtHxlVIYQ4NIBYIzBc--5TnEDA&s",
      name: "Samsung galaxy",
      price: 1299,
      rate: 4.02,
    },
    {
      id: 7,
      img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jxjUfuZLYtHxlVIYQ4NIBYIzBc--5TnEDA&s",
      name: "Samsung galaxy",
      price: 1299,
      rate: 4.02,
    },
  ];

  return (
    <div className="bg-white p-4 w-10/12">
      <h1 className="text-xl font-bold">Los Mejores Productos</h1>
      <div className="flex flex-wrap">
        {products.map((product) => (
          <ProductCard product={product} key={product.id} />
        ))}
      </div>
    </div>
  );
}
