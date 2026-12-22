import React from "react";
import { useState } from "react";
import { SignupForm } from "@/components/signup-form";

const Register = () => {
  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen bg-[#16272f] ">
      <SignupForm/>
    </div>
  );
};
export default Register;
