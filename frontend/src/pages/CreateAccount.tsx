import { type JSX } from "react";
import type { Ilogin } from "../interfaces/Ilogin";
import { toast } from "react-toastify";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { GiFastBackwardButton } from "react-icons/gi";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import type { RootState } from "../redux-store/store";
import { useDispatch, useSelector } from "react-redux";
import { darkMode, lightMode } from "../redux-store/store-slice/ThemeSlice";
import { LuSun } from "react-icons/lu";
import { FaMoon } from "react-icons/fa6";

const createSchema = z.object({
  name: z.string().min(4, "Name length must be greater or equal to 3."),
  email: z.string().refine((val) => val.includes("@gmail.com"), {
    message: "Invalid Email.",
  }),
  password: z
    .string()
    .refine(
      (val) =>
        /^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{8,}$/.test(val),
      {
        message:
          "Password must be at least 8 characters, number, and special character",
      }
    ),
});
const CreateAccount = (): JSX.Element => {
  const theme = useSelector((state: RootState) => state.changeMode.theme);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<Ilogin>({
    resolver: zodResolver(createSchema),
  });
  const submitHandler = async (data: Ilogin) => {
    try {
      const res = await axios.post(
        "http://localhost:4000/api/user/create",
        data
      );
      if (res.data.success) {
        toast.success(res.data.message);

        navigate("/");
      } else {
        toast.error(res.data.message);
      }
    } catch (error: any) {
      toast.error(error.message);
    }
  };

  return (
    <div
      className={`fixed top-0 h-screen w-screen ${
        theme === "light" ? "bg-blue-800" : "bg-black"
      } flex justify-center items-center `}
    >
      <form
        onSubmit={handleSubmit(submitHandler)}
        className="bg-white h-[60vh] w-1/4 shadow-md shadow-blue-800 rounded-2xl flex flex-col items-center justify-center "
      >
        <p
          className={`text-3xl ${
            theme === "light" ? "text-blue-600" : "text-black"
          } font-bold text-center mt-6 cursive`}
        >
          Create Account
        </p>
        <div
          className={
            errors.email || errors.name || errors.password
              ? "flex flex-col justify-center items-center h-[70%] w-full space-y-3 -translate-y-4"
              : "flex flex-col justify-center items-center h-[70%] w-full space-y-7 -translate-y-10"
          }
        >
          <input
            className={
              errors.name
                ? "w-[80%] h-[15%] pl-2 border border-red-600 rounded font-bold"
                : `w-[80%] h-[15%] pl-2 border ${
                    theme === "light" ? "border-blue-600" : null
                  } rounded font-bold`
            }
            placeholder="Username"
            {...register("name", { required: true })}
          />
          {errors?.name && (
            <p className="font-bold w-[80%] text-center text-red-500 text-sm">
              {errors?.name?.message}
            </p>
          )}
          <input
            className={
              errors.email
                ? "w-[80%] h-[15%] pl-2 border border-red-600 rounded font-bold"
                : `w-[80%] h-[15%] pl-2 border ${
                    theme === "light" ? "border-blue-600" : null
                  } rounded font-bold`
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
                : `w-[80%] h-[15%] pl-2 border ${
                    theme === "light" ? "border-blue-600" : null
                  } rounded font-bold`
            }
            type="password"
            placeholder="Password"
            {...register("password", { required: true })}
          />
          {errors?.password && (
            <p className="font-bold w-[80%] text-center text-red-500 text-sm">
              {errors?.password?.message}
            </p>
          )}
        </div>

        <button
          className={
            errors.email || errors.name || errors.password
              ? `border -translate-y-6  ${
                  theme === "light"
                    ? "border-blue-600 hover:bg-blue-900   bg-blue-600"
                    : "border hover:bg-black/90   bg-black"
                } text-white px-5 py-2 font-bold cursor-pointer`
              : `border -translate-y-18  ${
                  theme === "light"
                    ? "border-blue-600 hover:bg-blue-900   bg-blue-600"
                    : "border hover:bg-black/90   bg-black"
                } text-white px-5 py-2 font-bold cursor-pointer`
          }
          type="submit"
        >
          Create Account
        </button>
      </form>
      <GiFastBackwardButton
        color={theme === "light" ? "blue" : "black"}
        size={60}
        className="p-4 absolute top-20 right-32 rounded-4xl bg-white cursor-pointer animate-bounce"
        onClick={() => navigate("/")}
      />
      {theme === "light" ? (
        <div
          onClick={() => dispatch(darkMode())}
          className="p-4 absolute top-20 left-32 rounded-4xl text-3xl flex justify-center items-center space-x-2 bg-white cursor-pointer"
        >
          <FaMoon color="black" />
          <p className="text-sm font-bold">Dark</p>
        </div>
      ) : (
        <div
          onClick={() => dispatch(lightMode())}
          className="p-4 absolute top-20 left-32 rounded-4xl flex justify-center items-center space-x-2  text-3xl bg-white cursor-pointer"
        >
          <LuSun color="blue" />
          <p className="text-sm font-bold text-blue-600">Light</p>
        </div>
      )}
    </div>
  );
};

export default CreateAccount;
