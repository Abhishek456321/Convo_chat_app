import axios from "axios";
import { type JSX } from "react";
import { GiFastBackwardButton } from "react-icons/gi";
import { useNavigate } from "react-router-dom";
import type { IuserUpdate } from "../interfaces/IuserUpdate";
import { toast } from "react-toastify";
import { useForm } from "react-hook-form";
import z from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
const updateSchema = z.object({
  email: z.string().refine((val) => val.includes("@gmail.com"), {
    message: "Invalid Email.",
  }),
  oldPassword: z
    .string()
    .refine(
      (val) =>
        /^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{8,}$/.test(val),
      {
        message:
          "Password must be at least 8 characters, number, and special character",
      }
    ),
  newPassword: z
    .string()
    .refine(
      (val) =>
        /^(?=.*[a-z])(?=.*\d)(?=.*[!@#$%^&*])[a-zA-Z\d!@#$%^&*]{8,}$/.test(val),
      {
        message:
          "Password must be at least 8 characters, include uppercase, number, and special character",
      }
    ),
});
const UpdateAccount = (): JSX.Element => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<IuserUpdate>({ resolver: zodResolver(updateSchema) });
  const navigate = useNavigate();

  const submitHandler = async (data: IuserUpdate) => {
    try {
      const res = await axios.patch(
        "http://localhost:4000/api/user/update",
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
    <div className=" fixed top-0 h-screen w-screen bg-blue-800 flex justify-center items-center ">
      <form
        onSubmit={handleSubmit(submitHandler)}
        className={
          errors.email || errors.newPassword || errors.oldPassword
            ? "bg-white h-[60vh] w-1/4 shadow-md shadow-blue-800 rounded-2xl flex flex-col items-center"
            : "bg-white h-[50vh] w-1/4 shadow-md shadow-blue-800 rounded-2xl flex flex-col items-center "
        }
      >
        <p className="text-3xl cursive text-blue-600 font-bold text-center mt-8">
          Update Account
        </p>
        <div
          className={
            errors.email || errors.newPassword || errors.oldPassword
              ? "flex flex-col justify-center items-center h-[70%] w-full space-y-3 "
              : "flex flex-col justify-center items-center h-[70%] w-full space-y-7 -translate-y-8"
          }
        >
          <input
            className={
              errors.email
                ? "w-[80%] h-[15%] pl-2 border border-red-600 rounded font-bold"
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
              errors.oldPassword
                ? "w-[80%] h-[15%] pl-2 border border-red-600 rounded font-bold"
                : "w-[80%] h-[15%] pl-2 border border-blue-600 rounded font-bold"
            }
            type="password"
            placeholder="Old Password"
            {...register("oldPassword", { required: true })}
          />
          {errors?.oldPassword && (
            <p className="font-bold w-[80%] text-center text-red-500 text-sm">
              {errors?.oldPassword?.message}
            </p>
          )}
          <input
            className={
              errors.newPassword
                ? "w-[80%] h-[15%] pl-2 border border-red-600 rounded font-bold"
                : "w-[80%] h-[15%] pl-2 border border-blue-600 rounded font-bold"
            }
            type="password"
            placeholder="New Password"
            {...register("newPassword", { required: true })}
          />
          {errors?.newPassword && (
            <p className="font-bold w-[80%] text-center text-red-500 text-sm">
              {errors?.newPassword?.message}
            </p>
          )}
        </div>

        <button
          className={
            errors.email || errors.newPassword || errors.oldPassword
              ? "border  border-blue-600 hover:bg-blue-900   bg-blue-600 text-white px-5 py-2 font-bold cursor-pointer"
              : "border  border-blue-600 hover:bg-blue-900  -translate-y-12 bg-blue-600 text-white px-5 py-2 font-bold cursor-pointer"
          }
          type="submit"
        >
          Update Account
        </button>
      </form>
      <GiFastBackwardButton
        color="blue"
        size={60}
        className="p-4 absolute top-20 right-32 rounded-4xl bg-white cursor-pointer animate-bounce"
        onClick={() => navigate("/")}
      />
    </div>
  );
};

export default UpdateAccount;
