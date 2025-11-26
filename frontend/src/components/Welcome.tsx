import { RiWechatFill } from "react-icons/ri";
import { useSelector } from "react-redux";
import type { RootState } from "../redux-store/store";
const Welcome = () => {
  const theme = useSelector((state: RootState) => state.changeMode.theme);

  return (
    <div className="flex justify-center items-center space-x-3">
      <RiWechatFill
        size={200}
        color={theme === "light" ? "blue" : "black"}
      ></RiWechatFill>
      <p
        className={`font-bold cursive text-[4rem] ${
          theme === "light" ? "text-blue-700" : "text-black"
        }`}
      >
        Welcome to Convo....
      </p>
    </div>
  );
};

export default Welcome;
