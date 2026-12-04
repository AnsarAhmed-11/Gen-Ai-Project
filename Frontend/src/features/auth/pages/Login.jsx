import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import toast from "react-hot-toast";
import { useAuth } from "../hooks/useAuth";
const Login = () => {
  const { loading, handleLogin } = useAuth();
  const router = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const [err, setError] = useState("");
  const login = async (e) => {
    e.preventDefault();
    await handleLogin(formData.email, formData.password);
    toast.success("sucessfull login");
    router("/");
  };
  // if (loading) {
  //   return (
  //     <main className="h-screen w-screen bg-black flex items-center justify-center text-7xl text-white">
  //       <h1>Loading......</h1>
  //     </main>
  //   );
  // }
  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen bg-[#1C2541] ">
      <form
        onSubmit={login}
        className="flex flex-col justify-around h-90 w-90 bg-[#0B132B] border border-[#536278] rounded-2xl py-1.5 gap-2"
        noValidate
      >
        <h1 className="text-center text-2xl font-semibold">Login</h1>
        <label htmlFor="email" className="w-fit relative left-3 font-bold">
          Email
        </label>
        <input
          type="text"
          name="email"
          placeholder="Enter Email address"
          className="w-80 h-8 outline-none relative left-2 bg-white text-black rounded-lg"
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          required
        />
        <label htmlFor="password" className="w-fit relative left-3 font-bold">
          Password
        </label>
        <input
          type="text"
          name="password"
          placeholder="Enter Password"
          className="w-80 h-8 outline-none relative left-2 bg-white text-black rounded-lg"
          onChange={(e) =>
            setFormData({ ...formData, password: e.target.value })
          }
          required
        />
        <button className="h-8 w-40 bg-[#167D8D] rounded-3xl self-center font-bold">
          Login
        </button>

        {err && (
          <div className="relative b-80 h-8 self-center font-f  rounded-3xl w-80 text-center bg-red-600">
            {err}
          </div>
        )}
        <p className="text-center">
          Already have an account ?{" "}
          <Link to={"/"} className="text-[#167D8D]">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
