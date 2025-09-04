import { IoIosSearch } from "react-icons/io";

export default function SearchBar() {
  return (
    <div className="flex items-center px-4 bg-white my-4 h-16 w-9/10 max-w-280 rounded-3xl hover:bg-gray-100 shadow-md transition">
      <input
        placeholder="Search"
        autoComplete="off"
        className="flex-grow h-full focus:outline-none"
      />
      <button className="size-12 bg-red-600 text-white rounded-full cursor-pointer">
        <IoIosSearch className="mx-auto text-2xl" />
      </button>
    </div>
  );
}
