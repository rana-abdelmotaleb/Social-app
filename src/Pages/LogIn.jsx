import { addToast, Button, Form, Input } from "@heroui/react";
import React, { useContext, useEffect, useState } from "react";
import style from "./wave.module.css";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { logInSchema } from "../Schema/LogInScema";
import { logInApis } from "../Survices/Survices";
import { useNavigate } from "react-router-dom";
import bgImage from "./../assets/back.jpg";
import { AuthContext } from "../Context/AuthContextProvider";

export default function LogIn() {
  const navigate = useNavigate();
  const [isLoading, setIsLoading] = useState(false);
  const [erroeMessage, setErroeMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  const { setIsLoggedIn } = useContext(AuthContext);
  const { isloaded, setIsloaded } = useState(false);

  useEffect(() => {
    if (successMessage) {
      addToast({
        // title: "Success",
        description: successMessage,
        color: "success",
        timeout: 3000,
      });
    }
  }, [successMessage]);

  useEffect(() => {
    if (erroeMessage) {
      addToast({
        title: "Error",
        description: erroeMessage,
        color: "danger",
        timeout: 3000,
      });
    }
  }, [erroeMessage]);

  const {
    handleSubmit,
    register,
    formState: { errors },
  } = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(logInSchema),
    mode: "onBlur",
  });

  async function handleLogin(formData) {
    setIsLoading(true);
    const data = await logInApis(formData);
    setIsLoading(false);
    if (data.message == "success") {
      setErroeMessage("");
      setSuccessMessage(data.message);
      localStorage.setItem("token", data.token);
      setIsLoggedIn(true);
      setTimeout(() => {
        navigate(location.pathname);
      }, 1000);
    } else {
      setErroeMessage(data.error);
      setSuccessMessage("");
    }
    console.log(data);
  }
  return (
    <div className="min-h-screen relative grid grid-cols-1 xl:grid-cols-2 items-center  bg-cover bg-center px-6 lg:px-16 py-10 ">
      <img src={bgImage} className="absolute inset-0 max-xl:h-full bg-cover w-full" />
      <div className="bg-black/40 absolute inset-0 sm:hidden"></div>
      {/* welcome */}
      <div className="text-gray-300 text-center lg:max-w-lg">
        <h1 className="text-5xl font-bold mb-6 drop-shadow-lg ">
          {" "}
          Welcome back!{" "}
        </h1>
        <p className="text-lg leading-relaxed drop-shadow-md pb-10">
          Log in to your account to continue. Enter your email and password on
          the right to access your dashboard.
        </p>
      </div>

      <Form
        onSubmit={handleSubmit(handleLogin)}
        className="flex justify-center lg:justify-end w-full"
      >
        <div className="bg-white/95 dark:bg-[#1D1F22] backdrop-blur-md p-6 lg:p-8 rounded-2xl shadow-lg space-y-3 w-full max-w-md lg:max-w-xl max-lg:mx-auto lg:me-20">
          <h1 className="text-3xl font-bold text-center dark:text-white/75 text-gray-800 mb-4 tracking-wide">
            Login Form
          </h1>
          <Input
            variant="bordered"
            label="Email"
            type="email"
            placeholder=" "
            {...register("email")}
            // placeholder="Enter your name"
            className="dark:text-black!"
            isInvalid={Boolean(errors.email?.message)}
            errorMessage={errors.email?.message}
            classNames={{
              label: "text-gray-600 dark:text-gray-300",
              input: "text-gray-800 dark:text-white",
              inputWrapper: "bg-white dark:bg-zinc-900",
            }}
          />
          <Input
            variant="bordered"
            label="Password"
            type="password"
            placeholder=" "
            {...register("password")}
            // placeholder="Enter your password"
            isInvalid={Boolean(errors.password?.message)}
            errorMessage={errors.password?.message}
            classNames={{
              label: "text-gray-600 dark:text-gray-300",
              input: "text-gray-800 dark:text-white",
              inputWrapper: "bg-white dark:bg-zinc-900",
            }}
          />

          <Button
            isLoading={isLoading}
            type="submit"
            className="w-full bg-linear-to-tr from-blue-500 to-blue-900 text-white shadow-lg cursor-pointer"
            radius="full"
          >
            log in
          </Button>

          <p>
            U don't have an account?{" "}
            <Link to={"/register"} className="text-primary-500">
              Create an account
            </Link>
          </p>
        </div>
      </Form>
    </div>
  );
}
