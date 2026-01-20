import {
  addToast,
  Button,
  Form,
  Input,
  Select,
  SelectItem,
} from "@heroui/react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { schema } from "../Schema/RegesterScema";
import { registerationApi } from "../Survices/Survices";
import bgImage from "./../assets/back.jpg";

export default function Register() {
  const navigate = useNavigate();

  const [isLoading, setIsLoading] = useState(false);
  const [erroeMessage, setErroeMessage] = useState("");
  const [successMessage, setSuccessMessage] = useState("");
  useEffect(() => {
    if (successMessage) {
      addToast({
        // title: "Success",
        description: successMessage + " create account",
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
    reset,
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      password: "",
      rePassword: "",
      dateOfBirth: "",
      gender: "",
    },
    resolver: zodResolver(schema),
    mode: "onBlur",
  });

  async function handleregister(formData) {
    setIsLoading(true);
    const data = await registerationApi(formData);
    setIsLoading(false);
    if (data.error) {
      setErroeMessage(data.error);
      setSuccessMessage("");
    } else {
      reset();
      setErroeMessage("");
      setSuccessMessage(data.message);
      setTimeout(() => {
        navigate("/login");
      }, 1000);
    }
    console.log(data);
  }

  return (
    <div
      className="min-h-screen grid grid-cols-1 lg:grid-cols-2 items-center bg-cover bg-center px-6 lg:px-16 py-10 "
      style={{
        backgroundImage: `url(${bgImage})`,
      }}
    >
      {/* welcome */}
      <div className="text-gray-300 text-center max-w-lg max-lg:mx-auto">
        <h1 className="text-5xl font-bold mb-6 drop-shadow-lg">Welcome</h1>
        <p className="text-lg leading-relaxed drop-shadow-md pb-10">
          Create your account and join us today. Fill in your details on the
          right side to get started.
        </p>
      </div>

      <Form
        onSubmit={handleSubmit(handleregister)}
        className="flex justify-center lg:justify-end w-full"
      >
        <div className="bg-white/95 dark:bg-[#1D1F22] backdrop-blur-md p-6 lg:p-8 rounded-2xl shadow-lg space-y-3 w-full max-w-md lg:max-w-xl max-lg:mx-auto  lg:me-20">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-4 tracking-wide dark:text-white/75">
            Registeration Form
          </h1>
          <Input
            className="mb-2 block"
            placeholder=" "
            variant="bordered"
            label="Name"
            type="text"
            {...register("name")}
            // placeholder="Enter your name"
            isInvalid={Boolean(errors.name?.message)}
            errorMessage={errors.name?.message}
            classNames={{
              label: "text-gray-600 dark:text-gray-300",
              input: "text-gray-800 dark:text-white",
              inputWrapper: "bg-white dark:bg-zinc-900",
            }}
          />
          {/* <p>{errors.name?.message}</p>  */}
          <Input
            className="mb-2 block"
            placeholder=" "
            variant="bordered"
            label="Email"
            type="emil"
            {...register("email")}
            // placeholder="Enter your name"
            isInvalid={Boolean(errors.email?.message)}
            errorMessage={errors.email?.message}
            classNames={{
              label: "text-gray-600 dark:text-gray-300",
              input: "text-gray-800 dark:text-white",
              inputWrapper: "bg-white dark:bg-zinc-900",
            }}
          />
          <Input
            className="mb-2 block"
            placeholder=" "
            variant="bordered"
            label="Password"
            type="password"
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
          <Input
            className="mb-2 block"
            placeholder=" "
            variant="bordered"
            label="Confirm Password"
            type="password"
            {...register("rePassword")}
            // placeholder="Enter your ConfirmPassword"
            isInvalid={Boolean(errors.rePassword?.message)}
            errorMessage={errors.rePassword?.message}
            classNames={{
              label: "text-gray-600 dark:text-gray-300",
              input: "text-gray-800 dark:text-white",
              inputWrapper: "bg-white dark:bg-zinc-900",
            }}
          />
          <Input
            className="mb-2 block"
            placeholder=" "
            variant="bordered"
            label=" Date OF Birth"
            type="Date"
            {...register("dateOfBirth")}
            isInvalid={Boolean(errors.dateOfBirth?.message)}
            errorMessage={errors.dateOfBirth?.message}
            classNames={{
              label: "text-gray-600 dark:text-gray-300",
              input: "text-gray-800 dark:text-white",
              inputWrapper: "bg-white dark:bg-zinc-900",
            }}
          />
          <Select
            isInvalid={Boolean(errors.gender?.message)}
            errorMessage={errors.gender?.message}
            className="w-full dark:bg-black rounded-2xl"
            variant="bordered"
            label="gender"
            {...register("gender")}
            classNames={{
              label: "text-gray-600 dark:text-gray-300",
              input: "text-gray-800 dark:text-white",
              inputWrapper: "bg-white dark:bg-zinc-900",
            }}
          >
            <SelectItem
              classNames={{
                label: "text-gray-600 dark:text-gray-300",
                input: "text-gray-800 dark:text-white",
                inputWrapper: "bg-white dark:bg-zinc-900",
              }}
              key={"male"}
            >
              Male
            </SelectItem>
            <SelectItem
              classNames={{
                label: "text-gray-600 dark:text-gray-300",
                input: "text-gray-800 dark:text-white",
                inputWrapper: "bg-white dark:bg-zinc-900",
              }}
              key={"female"}
            >
              Female
            </SelectItem>
          </Select>

          <Button
            isLoading={isLoading}
            type="submit"
            className="w-full bg-linear-to-tr from-blue-500 to-blue-900 text-white shadow-lg cursor-pointer"
            radius="full"
          >
            Register
          </Button>

          <p className="py-1.5">
            Already have an account?{" "}
            <Link to={"/login"} className="text-primary-500">
              Log IN
            </Link>
          </p>
        </div>
      </Form>
    </div>
  );
}
