// import { Link, useNavigate } from "react-router-dom";
// import { TbUserEdit } from "react-icons/tb";
// import { type JSX } from "react";
// import type { IloginP } from "../interfaces/Ilogin";
// import axios from "axios";
// import { toast } from "react-toastify";
// import { io } from "socket.io-client";
// import { useSocket } from "../components/SocketProvider";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { zodResolver } from "@hookform/resolvers/zod";
// import { FaMoon } from "react-icons/fa6";
// import { LuSun } from "react-icons/lu";
// import { useDispatch, useSelector } from "react-redux";
// import type { RootState } from "../redux-store/store";
// import { darkMode, lightMode } from "../redux-store/store-slice/ThemeSlice";
// const loginSchema = z.object({
//   email: z
//     .string()
//     .refine((val) => val.includes("@gmail.com"), { message: "Invalid Email." }),
//   password: z
//     .string()
//     .refine(
//       (val) =>
//         /^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{8,}$/.test(val),
//       {
//         message:
//           "Password must be at least 8 characters, number and  special character",
//       }
//     ),
// });
// const LoginPage = (): JSX.Element => {
//   const theme = useSelector((state: RootState) => state.changeMode.theme);
//   const dispatch = useDispatch();
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm<IloginP>({ resolver: zodResolver(loginSchema) });
//   const store = useSocket();
//   const navigate = useNavigate();
//   const connectSocket = (id: string) => {
//     const socket_io = io("http://localhost:4000", {
//       query: {
//         user: id,
//       },
//     });
//     store?.setSocket(socket_io);
//   };

//   const onSubmit = async (data: IloginP) => {
//     try {
//       const res = await axios.post(
//         "http://localhost:4000/api/user/login",
//         data
//       );
//       if (res.data.success) {
//         localStorage.setItem("token", res.data.token);

//         connectSocket(res.data.id);
//         navigate("/chat");
//         toast.success(res.data.message);
//       } else {
//         toast.error(res.data.message);
//       }
//     } catch (error: any) {
//       toast.error(error.message);
//     }
//   };

//   return (
//     <div
//       className={`fixed top-0 h-screen w-screen ${
//         theme === "light" ? "bg-blue-800" : "bg-black"
//       }  flex justify-center items-center `}
//     >
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className={`bg-white h-[50vh] w-1/4 shadow-md ${
//           theme === "light" ? "shadow-blue-800" : "shadow-black"
//         } rounded-2xl flex flex-col items-center `}
//       >
//         <p
//           className={`text-3xl cursive ${
//             theme === "light" ? "text-blue-800" : "text-black"
//           } font-bold text-center mt-8`}
//         >
//           Login
//         </p>
//         <div
//           className={
//             errors.email || errors.password
//               ? "flex flex-col justify-center items-center h-[70%] w-full space-y-4 -translate-y-10"
//               : "flex flex-col justify-center items-center h-[70%] w-full space-y-7 -translate-y-10"
//           }
//         >
//           <input
//             className={
//               errors.email
//                 ? "w-[80%] h-[15%] pl-2 border border-red-600 rounded font-bold "
//                 : `w-[80%] h-[15%] pl-2 border ${
//                     theme === "light" ? "border-blue-800" : "border-black"
//                   } rounded font-bold`
//             }
//             placeholder="Email"
//             {...register("email")}
//           />
//           {errors?.email && (
//             <p className="font-bold w-[80%] text-center text-red-500 text-sm">
//               {errors?.email?.message}
//             </p>
//           )}
//           <input
//             className={
//               errors.password
//                 ? "w-[80%] h-[15%] pl-2 border border-red-600 rounded font-bold"
//                 : `w-[80%] h-[15%] pl-2 border ${
//                     theme === "light" ? "border-blue-800" : "border-black"
//                   } rounded font-bold`
//             }
//             type="password"
//             placeholder="Password"
//             {...register("password", { required: true })}
//           />
//           {errors?.password && (
//             <p className="font-bold text-center w-[80%] text-red-500 text-sm">
//               {errors?.password?.message}
//             </p>
//           )}
//         </div>

//         <button
//           className={
//             errors.email || errors.password
//               ? `border -translate-y-18  ${
//                   theme === "light"
//                     ? "border-blue-600  hover:bg-blue-900 bg-blue-600"
//                     : "  hover:bg-black/50 bg-black"
//                 } text-white px-6 py-2 font-bold cursor-pointer`
//               : `border -translate-y-25 ${
//                   theme === "light"
//                     ? "border-blue-600  hover:bg-blue-900 bg-blue-600"
//                     : "  hover:bg-black/95 bg-black"
//                 }  text-white px-6 py-2 font-bold cursor-pointer`
//           }
//           type="submit"
//         >
//           Login
//         </button>
//         <Link
//           to="/register"
//           className={
//             errors.email || errors.password
//               ? `underline -translate-y-13 cursive  text-[19px] font-bold ${
//                   theme === "light" ? "text-blue-600" : "text-black"
//                 } cursor-pointer`
//               : `underline -translate-y-18 cursive  text-[19px] font-bold ${
//                   theme === "light" ? "text-blue-600" : "text-black"
//                 } cursor-pointer`
//           }
//         >
//           Create Account
//         </Link>
//       </form>
//       <TbUserEdit
//         color={theme === "light" ? "blue" : "black"}
//         size={60}
//         className="p-4 absolute top-20 right-32 rounded-4xl bg-white cursor-pointer animate-bounce"
//         onClick={() => navigate("/update")}
//       />
//       {theme === "light" ? (
//         <div
//           onClick={() => dispatch(darkMode())}
//           className="p-4 absolute top-20 left-32 rounded-4xl text-3xl flex justify-center items-center space-x-2 bg-white cursor-pointer"
//         >
//           <FaMoon color="black" />
//           <p className="text-sm font-bold">Dark</p>
//         </div>
//       ) : (
//         <div
//           onClick={() => dispatch(lightMode())}
//           className="p-4 absolute top-20 left-32 rounded-4xl flex justify-center items-center space-x-2  text-3xl bg-white cursor-pointer"
//         >
//           <LuSun color="blue" />
//           <p className="text-sm font-bold text-blue-600">Light</p>
//         </div>
//       )}
//     </div>
//   );
// };

// export default LoginPage;
