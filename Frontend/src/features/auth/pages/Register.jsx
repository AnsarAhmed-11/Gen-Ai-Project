import React from "react";
import { useState } from "react";
import toast from "react-hot-toast";
import { Link } from "react-router";
import { useAuth } from "../hooks/useAuth";
const Register = () => {
  const { handleRegister, loading } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
  });
  const [err, setError] = useState("");
  const register = async (e) => {
    e.preventDefault();
    const res = await handleRegister(
      formData.name,
      formData.email,
      formData.password
    );
    toast.success("register successfully")
    router("/")
  };
  if (loading) {
    return (
      <main className="h-screen w-screen bg-black flex items-center justify-center text-5xl text-white">
        loading...
      </main>
    );
  }
  return (
    <div className="flex flex-col justify-center items-center h-screen w-screen bg-[#1C2541] ">
      <form
        onSubmit={register}
        className="flex flex-col justify-around h-90 w-90 bg-[#0B132B] border border-[#536278] rounded-2xl py-1.5 gap-2"
        noValidate
      >
        <h1 className="text-center text-2xl font-semibold">Register</h1>
        <label htmlFor="name" className="w-fit relative left-3 font-bold">
          Userame
        </label>
        <input
          type="text"
          name="name"
          placeholder="Enter Username"
          className="w-80 h-8 outline-none relative left-2 bg-white text-black rounded-lg ml-9"
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          required
        />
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
          Register
        </button>

        {err && (
          <div className="relative b-80 h-8 self-center font-f  rounded-3xl w-80 text-center bg-red-600">
            {err}
          </div>
        )}
        <p className="text-center">
          Already have an account ?{" "}
          <Link to={"/login"} className="text-[#167D8D]">
            Login
          </Link>
        </p>
      </form>
      {err && <div>{err}</div>}
    </div>
  );
}
export default Register;
