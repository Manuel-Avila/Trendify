import { NavLink } from "react-router-dom";
import { useState, useEffect, useRef } from "react";
import { FiShoppingBag } from "react-icons/fi";
import { CiMenuBurger, CiShoppingCart } from "react-icons/ci";
import LoginModal from "../modals/LoginModal";
import RegisterModal from "../modals/RegisterModal";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const menuRef = useRef(null);

  const openLoginModal = () => {
    setIsLoginModalOpen(true);
    setIsMenuOpen(false);
  };
  const closeLoginModal = () => setIsLoginModalOpen(false);

  const openRegisterModal = () => {
    setIsRegisterModalOpen(true);
    setIsMenuOpen(false);
  };
  const closeRegisterModal = () => setIsRegisterModalOpen(false);

  const handleOpenMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setIsMenuOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <header className="flex justify-between items-center px-6 h-16 bg-white">
      <NavLink to="/">
        <FiShoppingBag className="text-primary-red size-8" />
      </NavLink>
      <nav className="hidden xs:flex items-center h-full gap-8">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/wishlist">Wishlist</NavLink>
        <NavLink to="/shopping-cart">Cart</NavLink>
      </nav>
      <div className="flex gap-x-5 text-2xl">
        <NavLink to="/shopping-cart">
          <CiShoppingCart />
        </NavLink>
        <div className="relative" ref={menuRef}>
          <CiMenuBurger className="cursor-pointer" onClick={handleOpenMenu} />
          {isMenuOpen && (
            <nav className="flex flex-col p-4 w-auto min-w-30 gap-3 absolute right-0 bg-white text-base rounded-2xl">
              <button className="hamburguer-link" onClick={openLoginModal}>
                Login In
              </button>
              <button className="hamburguer-link" onClick={openRegisterModal}>
                Register
              </button>
              <hr className="text-gray-300" />
              <NavLink to="/" className="hamburguer-link xs:hidden">
                Home
              </NavLink>
              <NavLink to="/wishlist" className="hamburguer-link xs:hidden">
                Wishlist
              </NavLink>
              <NavLink to="/my-orders" className="hamburguer-link">
                My Orders
              </NavLink>
            </nav>
          )}
        </div>
      </div>

      <LoginModal isOpen={isLoginModalOpen} onClose={closeLoginModal} />
      <RegisterModal
        isOpen={isRegisterModalOpen}
        onClose={closeRegisterModal}
      />
    </header>
  );
}
