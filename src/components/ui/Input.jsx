import { useId } from "react";

export default function Input({ name, value, setValue, type = "text" }) {
  const id = useId();
  const handleChange = (e) => {
    setValue(e.target.value);
  };

  return (
    <div className="relative mt-6 w-full">
      <input
        type={type}
        id={id}
        value={value}
        onChange={handleChange}
        className="peer block w-full px-2 py-2 text-gray-900 bg-transparent border-b-2 border-gray-300 focus:outline-none focus:ring-0 focus:border-red-600 focus:text-black"
        placeholder=" "
      />
      <label
        htmlFor={id}
        className={`absolute -top-4 text-gray-500 transition-all duration-300 peer-placeholder-shown:top-2 peer-placeholder-shown:text-gray-400 
        peer-focus:top-[-16px] peer-focus:text-primary-red text-sm`}
      >
        {name}
      </label>
    </div>
  );
}
