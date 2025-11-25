import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { BrowserRouter } from "react-router-dom";
import { ToastContainer } from "react-toastify";
import { SocketProvider } from "./components/SocketProvider.tsx";
import { ErrorBoundry } from "./global/ErrorBoundry.tsx";
// import Test from "./global/Test.tsx";

createRoot(document.getElementById("root")!).render(
  <BrowserRouter>
    <ToastContainer
      position="top-center"
      autoClose={3000}
      hideProgressBar={false}
      newestOnTop={false}
      closeOnClick
      rtl={false}
      pauseOnFocusLoss
      draggable
      pauseOnHover
      theme="light"
    />
    <SocketProvider>
      <ErrorBoundry>
        <App />
      </ErrorBoundry>
    </SocketProvider>
  </BrowserRouter>
);
// createRoot(document.getElementById("root")!).render(
//   <ErrorBoundry>
//     <Test></Test>
//   </ErrorBoundry>
// );
