import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import type { AppDispatch } from "../redux/store";
import { login } from "../redux/authSlice";

type LoginData = {
  email: string;
  password: string;
};

const Login = () => {
  const [form, setForm] = useState<LoginData>({
    email: "",
    password: "",
  });

  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const storedUser = localStorage.getItem("user");

    if (!storedUser) {
      toast.error("No user found, please signup first!");
      return;
    }

    const user = JSON.parse(storedUser);

    // simple validation
    if (user.email === form.email && user.password === form.password) {
      toast.success("Login Successful");
      localStorage.setItem("isAuth", "true");
      dispatch(
        login({
          username: user.username,
          email: user.email,
        }),
      );
      navigate("/");
    } else {
      toast.error("Invalid email or password ❌");
    }
  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="w-[350px] bg-white p-6 rounded-xl shadow-lg flex flex-col gap-5"
      >
        <h2 className="text-2xl font-bold text-center text-green-600">Login</h2>

        {/* Email */}
        <input
          type="email"
          name="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email"
          className="border p-3 rounded-md outline-none focus:ring-2 focus:ring-green-400"
          required
        />

        {/* Password */}
        <input
          type="password"
          name="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter password"
          className="border p-3 rounded-md outline-none focus:ring-2 focus:ring-green-400"
          required
        />

        <button
          type="submit"
          className="bg-green-500 text-white py-3 rounded-md font-semibold hover:bg-green-600 transition-all"
        >
          Login
        </button>
      </form>
    </div>
  );
};

export default Login;
