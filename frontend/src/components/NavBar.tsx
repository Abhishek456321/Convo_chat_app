import { IoChatbubbles } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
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
  console.log(theme);
  const navigate = useNavigate();
  const store = useSocket();
  const logoutHandler = (): void => {
    if (localStorage.getItem("token")) {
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
          className={`cursive ${
            theme === "light" ? "text-blue-600" : "text-black"
          } text-2xl font-bold`}
        >
          Convo
        </p>
      </div>
      <div>
        <button
          onClick={logoutHandler}
          className={`px-6 py-2 ${
            theme === "light"
              ? "bg-blue-600 hover:bg-blue-800"
              : "bg-black hover:bg-black/90"
          } translate-x-60 text-white font-bold cursor-pointer `}
        >
          LogOut
        </button>
        <button
          onClick={() => {
            if (theme === "light") {
              dispatch(darkMode());
            } else {
              dispatch(lightMode());
            }
          }}
          className={
            theme === "light"
              ? "px-6 py-2 border border-blue-700  text-blue-600 font-bold cursor-pointer hover:text-white hover:bg-blue-800"
              : "px-6 py-2 border  text-black font-bold cursor-pointer hover:text-white hover:bg-black"
          }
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
      </div>
    </nav>
  );
};

export default NavBar;
