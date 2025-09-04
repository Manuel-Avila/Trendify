import { RouterProvider } from "react-router-dom";
import router from "./router";
import Modal from "react-modal";

Modal.setAppElement("#root");

export default function App() {
  return <RouterProvider router={router} />;
}
