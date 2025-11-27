import React from "react";
import { useNavigate, useSearchParams } from "react-router-dom";

import { useSocket } from "./SocketProvider";
import { io } from "socket.io-client";

const Authenticate = ({ children }: { children: React.ReactNode }) => {
  const [query] = useSearchParams();

  const store = useSocket();

  const token = localStorage.getItem("token");
  if (token) {
    return children;
  } else {
    const token = query.get("token");
    const id = query.get("id");
    if (token && id) {
      localStorage.setItem("token", token as string);
      const socket_io = io("http://localhost:4000", {
        query: {
          user: id,
        },
      });
      store?.setSocket(socket_io);
    }
  }
};

export default Authenticate;
