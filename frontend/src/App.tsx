import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import CreateAccount from "./pages/CreateAccount";
import UpdateAccount from "./pages/UpdateAccount";
import ChatPage from "./pages/ChatPage";
import type { RootState } from "./redux-store/store";
import { useSelector } from "react-redux";
import { useEffect } from "react";
import Authenticate from "./components/Authenticate";
import UserPage from "./pages/UserPage";

const App = () => {
  const theme = useSelector((state: RootState) => state.changeMode.theme);
  useEffect(() => {
    const html = document.documentElement;
    if (theme === "dark") {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }
    localStorage.setItem("theme", theme as string);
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
        <Route
          path="/chat"
          element={
            <Authenticate>
              <ChatPage></ChatPage>
            </Authenticate>
          }
        ></Route>
        <Route
          path="/users"
          element={
            <Authenticate>
              <UserPage></UserPage>
            </Authenticate>
          }
        ></Route>
      </Routes>
    </>
  );
};
export default App;
