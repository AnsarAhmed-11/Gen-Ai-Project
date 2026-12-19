import React from "react";
import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { useAuth } from "../hooks/useAuth";
import Loading from "../components/Loading";
import toast from "react-hot-toast";
const Login = () => {
  const { loading, handleLogin, err, setError } = useAuth();
  const router = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const login = async (e) => {
    e.preventDefault();
    const res = await handleLogin(formData.email, formData.password);
    console.log("response of data",res)
    router("/");
  };
  if (loading) {
    return (
      <Loading text="Loading Login Page"/>
    );
  }
  // console.log("here is error",err)
  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen bg-[#1C2541] font-semibold text-white ">
      <form
        onSubmit={login}
        className="flex flex-col justify-around h-90 w-90 bg-[#0B132B] border border-[#536278] rounded-2xl py-1.5 gap-2"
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
          <Link to={"/register"} className="text-[#167D8D]">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;
