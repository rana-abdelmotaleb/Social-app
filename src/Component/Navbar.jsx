import {
  Button,
  Navbar as HeroUiNavBar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
} from "@heroui/react";
import { useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { AuthContext } from "../Context/AuthContextProvider";
import { useDarkMode } from "../hooks/useDarkMode";

export default function Navbar() {
  const { isLoggedIn, setIsLoggedIn, setUserData } = useContext(AuthContext);
  const navigate = useNavigate();
  const { isDark, toggleTheme } = useDarkMode();

  function logOut() {
    localStorage.removeItem("token");
    setIsLoggedIn(false);
    setUserData(null);
    navigate("/login");
  }

  function login() {
    navigate("/login");
  }

  function signUp() {
    navigate("/register");
  }

  return (
    <HeroUiNavBar className="bg-white dark:bg-[#1d1f22] shadow-md px-6 py-2 sticky top-0 z-50">
      {/* Logo على اليسار */}
      <NavbarBrand>
        <Link
          to="/"
          className="flex items-center gap-3 hover:gap-4 transition-all duration-300"
        >
          {/* لوجو موجة هندسية */}
          <div className="w-10 h-10 flex items-center justify-center">
            <svg
              className="w-full h-full animate-bounce"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M2 12C4 8 8 8 10 12C12 16 16 16 18 12C20 8 22 8 22 12"
                stroke="url(#grad1)"
                strokeWidth="2"
                strokeLinecap="round"
              />
              <defs>
                <linearGradient id="grad1" x1="0" y1="0" x2="24" y2="0">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="100%" stopColor="#3B82F6" />
                </linearGradient>
              </defs>
            </svg>
          </div>

          {/* اسم الموقع */}
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-blue-700">
            BluWave
          </span>
        </Link>
      </NavbarBrand>

      {/* روابط الوسط */}
      {isLoggedIn && (
        <div className="hidden sm:flex gap-4 justify-center">
          <NavbarItem>
            <Link
              to="/profile"
              className="text-gray-700 dark:text-gray-100  active:text-blue-600 hover:text-blue-600 transition-colors"
            >
              Profile
            </Link>
          </NavbarItem>
          <NavbarItem isActive>
            <Link
              to="/"
              className="text-gray-700 dark:text-gray-100  active:text-blue-600 hover:text-blue-600 transition-colors"
            >
              Home
            </Link>
          </NavbarItem>
        </div>
      )}

      {/* الأزرار على اليمين */}
      <NavbarContent justify="end" className="space-x-4">
        <Button isIconOnly variant="light" onClick={toggleTheme}>
          {isDark ? "☀️" : "🌙"}
        </Button>

        {isLoggedIn ? (
          <NavbarItem>
            <Button
              color="danger"
              variant="flat"
              className="px-5 py-2 rounded-full bg-red-600 text-white dark:text-white/75 shadow hover:bg-red-500 hover:scale-105 transition-transform duration-300"
              onPress={logOut}
            >
              Log Out
            </Button>
          </NavbarItem>
        ) : (
          <>
            <NavbarItem>
              <Button
                color="default"
                variant="flat"
                className="px-5 py-2 rounded-full border border-gray-300 text-gray-800 hover:bg-gray-100 hover:scale-105 transition-all duration-300"
                onPress={login}
              >
                Log In
              </Button>
            </NavbarItem>
            <NavbarItem>
              <Button
                color="primary"
                variant="flat"
                className="px-5 py-2 rounded-full bg-blue-600 text-white hover:bg-blue-700 hover:scale-105 transition-all duration-300"
                onPress={signUp}
              >
                Sign Up
              </Button>
            </NavbarItem>
          </>
        )}
      </NavbarContent>
    </HeroUiNavBar>
  );
}
