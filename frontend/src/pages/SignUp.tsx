import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

type FormData = {
  username: string;
  email: string;
  password: string;
};

const SignUp = () => {
  const [form, setForm] = useState<FormData>({
    username: "",
    email: "",
    password: "",
  });

  const navigate = useNavigate()

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    localStorage.setItem("user", JSON.stringify(form));

    toast.success("SignUp Successfully")

    navigate("/login")

  };

  return (
    <div className="w-full min-h-screen flex items-center justify-center bg-slate-100">
      <form
        onSubmit={handleSubmit}
        className="w-[350px] bg-white p-6 rounded-xl shadow-lg flex flex-col gap-5"
      >
        <h2 className="text-2xl font-bold text-center text-green-600">
          Sign Up
        </h2>

        {/* Username */}
        <input
          type="text"
          name="username"
          value={form.username}
          onChange={handleChange}
          placeholder="Enter username"
          className="border p-3 rounded-md outline-none focus:ring-2 focus:ring-green-400"
          required
        />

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
          Create Account
        </button>
      </form>
    </div>
  );
};

export default SignUp;