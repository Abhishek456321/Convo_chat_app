import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import CreateAccount from "./pages/CreateAccount";
import UpdateAccount from "./pages/UpdateAccount";
import ChatPage from "./pages/ChatPage";
import type { RootState } from "./redux-store/store";
import { useSelector } from "react-redux";
import { useEffect } from "react";

const App = () => {
  const theme = useSelector((state: RootState) => state.changeMode.theme);
  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);
  return (
    <>
      <Routes>
        <Route path="/" element={<LoginPage></LoginPage>}></Route>
        <Route
          path="/register"
          element={<CreateAccount></CreateAccount>}
        ></Route>
        <Route path="/update" element={<UpdateAccount></UpdateAccount>}></Route>
        <Route path="/chat" element={<ChatPage></ChatPage>}></Route>
      </Routes>
    </>
  );
};
export default App;
