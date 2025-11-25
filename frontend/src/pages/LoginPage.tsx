import { Link, useNavigate } from "react-router-dom";
import { TbUserEdit } from "react-icons/tb";
import { type JSX } from "react";
import type { IloginP } from "../interfaces/Ilogin";
import axios from "axios";
import { toast } from "react-toastify";
import { io } from "socket.io-client";
import { useSocket } from "../components/SocketProvider";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
const loginSchema = z.object({
  email: z
    .string()
    .refine((val) => val.includes("@gmail.com"), { message: "Invalid Email." }),
  password: z
    .string()
    .refine(
      (val) =>
        /^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{8,}$/.test(val),
      {
        message:
          "Password must be at least 8 characters, number and  special character",
      }
    ),
});
const LoginPage = (): JSX.Element => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IloginP>({ resolver: zodResolver(loginSchema) });
  const store = useSocket();
  const navigate = useNavigate();
  const connectSocket = (id: string) => {
    const socket_io = io("http://localhost:4000", {
      query: {
        user: id,
      },
    });
    store?.setSocket(socket_io);
  };

  const onSubmit = async (data: IloginP) => {
    try {
      const res = await axios.post(
        "http://localhost:4000/api/user/login",
        data
      );
      if (res.data.success) {
        localStorage.setItem("token", res.data.token);

        connectSocket(res.data.id);
        navigate("/chat");
        toast.success(res.data.message);
      } else {
        toast.error(res.data.message);
      }
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div className=" fixed top-0 h-screen w-screen bg-blue-800 flex justify-center items-center ">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white h-[50vh] w-1/4 shadow-md shadow-blue-800 rounded-2xl flex flex-col items-center "
      >
        <p className="text-3xl cursive text-blue-600 font-bold text-center mt-8">
          Login
        </p>
        <div
          className={
            errors.email || errors.password
              ? "flex flex-col justify-center items-center h-[70%] w-full space-y-4 -translate-y-10"
              : "flex flex-col justify-center items-center h-[70%] w-full space-y-7 -translate-y-10"
          }
        >
          <input
            className={
              errors.email
                ? "w-[80%] h-[15%] pl-2 border border-red-600 rounded font-bold "
                : "w-[80%] h-[15%] pl-2 border border-blue-600 rounded font-bold"
            }
            placeholder="Email"
            {...register("email")}
          />
          {errors?.email && (
            <p className="font-bold w-[80%] text-center text-red-500 text-sm">
              {errors?.email?.message}
            </p>
          )}
          <input
            className={
              errors.password
                ? "w-[80%] h-[15%] pl-2 border border-red-600 rounded font-bold"
                : "w-[80%] h-[15%] pl-2 border border-blue-600 rounded font-bold"
            }
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
          />
          {errors?.password && (
            <p className="font-bold text-center w-[80%] text-red-500 text-sm">
              {errors?.password?.message}
            </p>
          )}
        </div>

        <button
          className={
            errors.email || errors.password
              ? "border  border-blue-600  -translate-y-18 hover:bg-blue-900 bg-blue-600 text-white px-6 py-2 font-bold cursor-pointer"
              : "border  border-blue-600  -translate-y-25 hover:bg-blue-900 bg-blue-600 text-white px-6 py-2 font-bold cursor-pointer"
          }
          type="submit"
        >
          Login
        </button>
        <Link
          to="/register"
          className={
            errors.email || errors.password
              ? "underline -translate-y-13 cursive  text-[19px] font-bold text-blue-600 cursor-pointer"
              : "underline -translate-y-18 cursive  text-[19px] font-bold text-blue-600 cursor-pointer"
          }
        >
          Create Account
        </Link>
      </form>
      <TbUserEdit
        color="blue"
        size={60}
        className="p-4 absolute top-20 right-32 rounded-4xl bg-white cursor-pointer animate-bounce"
        onClick={() => navigate("/update")}
      />
    </div>
  );
};

export default LoginPage;
