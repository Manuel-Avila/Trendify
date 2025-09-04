import { FiShoppingBag } from "react-icons/fi";
import Input from "../ui/Input";
import { useState } from "react";
import Modal from "react-modal";
import { useId } from "react";

export default function LoginModal({ isOpen, onClose }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("a");
    onClose();
  };

  const rememberMeId = useId();

  return (
    <Modal
      isOpen={isOpen}
      onRequestClose={onClose}
      className="flex flex-col justify-center items-center gap-7 bg-white p-10 w-5/6 max-w-140 rounded-3xl"
      overlayClassName="fixed inset-0 bg-black/60 flex justify-center items-center"
    >
      <FiShoppingBag className="text-primary-red size-20" />
      <h1 className="text-4xl font-bold">Login</h1>
      <form
        onSubmit={handleSubmit}
        className="min-w-50 max-w-100 w-9/12 flex flex-col justify-center items-center"
      >
        <Input name="Email" value={email} setValue={setEmail} />
        <Input
          name="Password"
          value={password}
          setValue={setPassword}
          type="password"
        />
        <div className="mt-5">
          <input type="checkbox" id={rememberMeId} />
          <label htmlFor={rememberMeId} className="ml-2">
            Remember me
          </label>
        </div>
        <button className="button red-button mt-4 w-8/12">Login</button>
        <span className="my-3">Or</span>
        <button
          type="button"
          className="button flex justify-center items-center gap-2 w-8/12 border border-black rounded-2xl p-1 hover:bg-gray-100"
        >
          <img
            src="/icons/google-icon.svg"
            alt="Google icon"
            className="size-8"
          />
          Google
        </button>
      </form>
    </Modal>
  );
}
