import React from "react";
import { LoginForm } from "@/components/login-form";
const Login = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen bg-[#1b1e24] font-semibold text-white ">
      <LoginForm />
    </div>
  );
};

export default Login;
