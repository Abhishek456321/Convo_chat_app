import { IoChatbubbles } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { Link } from "react-router-dom";
import { toast } from "react-toastify";
import { useSocket } from "./SocketProvider";
import { useDispatch, useSelector } from "react-redux";
import { FaMoon } from "react-icons/fa6";
import { LuSun } from "react-icons/lu";
import type { RootState } from "../redux-store/store";
import { darkMode, lightMode } from "../redux-store/store-slice/ThemeSlice";
const NavBar = () => {
  const theme = useSelector((state: RootState) => state.changeMode.theme);
  const dispatch = useDispatch();

  const navigate = useNavigate();
  const store = useSocket();
  const logoutHandler = (): void => {
    const token = localStorage.getItem("token");
    if (token) {
      localStorage.removeItem("token");

      toast.success("logout successfully.");
      store?.socket?.disconnect();
      store?.setSocket(null);
      navigate("/");
    }
  };
  return (
    <nav className=" fixed top-0 h-[9vh] w-full flex justify-around items-center  shadow-md">
      <div className="flex justify-center items-center space-x-3">
        <IoChatbubbles
          size={40}
          color={theme === "light" ? "blue" : "black"}
        ></IoChatbubbles>
        <p
          className={`cursive 
           text-blue-600 dark:text-black
          text-2xl font-bold`}
        >
          Convo
        </p>
      </div>
      <div className="flex justify-around space-x-10">
        <button
          onClick={() => {
            if (theme === "light") {
              dispatch(darkMode());
            } else {
              dispatch(lightMode());
            }
          }}
          className="
             px-6 py-2 border border-blue-700  dark:border-black dark:text-black  text-blue-600 dark:hover:text-white dark:hover:bg-black font-bold cursor-pointer hover:text-white hover:bg-blue-800"
        >
          {theme === "light" ? (
            <p className="flex justify-center items-center">
              Dark
              <FaMoon className="ml-2" />
            </p>
          ) : (
            <p className="flex justify-center items-center">
              Light
              <LuSun className="ml-2" />
            </p>
          )}
        </button>
        <Link
          to="/users"
          className={`px-6 py-2  
           
             bg-blue-600 hover:bg-blue-800
              dark:bg-black dark:hover:bg-black/90
           text-white font-bold cursor-pointer `}
        >
          Users
        </Link>
        <button
          onClick={logoutHandler}
          className={`px-6 py-2  
           
             bg-blue-600 hover:bg-blue-800
              dark:bg-black dark:hover:bg-black/90
            text-white font-bold cursor-pointer `}
        >
          LogOut
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
