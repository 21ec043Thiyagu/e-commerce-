import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {

  const navigate = useNavigate()

  const [data, setData] = useState({ name: "", email: "", password: "" })
  const [errorda, setErrorda] = useState("")

  const handlechange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
    setErrorda("")
  }

  const handlesumbit = async (e) => {
    e.preventDefault()

    if (!data.name) {
      setErrorda("Name is required")
      return
    }
    if (!data.email) {
      setErrorda("Email is required")
      return
    }
    if (!data.password) {
      setErrorda("Password is required")
      return
    }
    if (data.password.length < 8) {
      setErrorda("Password must be at least 8 characters")
      return
    }

    try {
      const res = await axios.post("http://localhost:5000/api/demo/route", data)
      alert(res.data.msg)
      setData({ name: "", email: "", password: "" })
      setErrorda("")
      navigate("/loginregister")
    } catch (error) {
      setErrorda(error.response?.data?.msg || "Something went wrong, try again")
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-6 text-white">

      {/* Background Glow */}
      <div className="absolute w-96 h-96 bg-yellow-400 opacity-10 blur-3xl rounded-full top-20 left-20"></div>
      <div className="absolute w-96 h-96 bg-orange-500 opacity-10 blur-3xl rounded-full bottom-20 right-20"></div>

      <div className="relative w-full max-w-md bg-[#1b1b1b] border border-gray-800 rounded-3xl p-10 shadow-2xl">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-serif mb-3">
            Create <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Account</span>
          </h1>
          <p className="text-gray-400 text-sm">
            Join our premium interior collection
          </p>
          <div className="w-16 h-[2px] bg-yellow-400 mx-auto mt-4"></div>
        </div>

        {/* Form */}
        <form onSubmit={handlesumbit} className="flex flex-col gap-6">

          {/* Name */}
          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400">
              Name
            </label>
            <input
              type="text"
              name="name"
              value={data.name}
              onChange={handlechange}
              placeholder="Enter your name"
              className="w-full mt-2 bg-[#141414] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition"
            />
          </div>

          {/* Email */}
          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400">
              Email
            </label>
            <input
              type="email"
              name="email"
              value={data.email}
              onChange={handlechange}
              placeholder="Enter your email"
              className="w-full mt-2 bg-[#141414] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition"
            />
          </div>

          {/* Password */}
          <div>
            <label className="text-xs uppercase tracking-widest text-gray-400">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={data.password}
              onChange={handlechange}
              placeholder="Minimum 8 characters"
              className="w-full mt-2 bg-[#141414] border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-yellow-400 transition"
            />
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="mt-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black py-3 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg"
          >
            Register →
          </button>

        </form>

        {/* Error Message */}
        {errorda && (
          <div className="mt-6 px-4 py-3 bg-red-500 bg-opacity-10 border border-red-500 border-opacity-30 rounded-xl text-red-400 text-sm text-center">
            ⚠ {errorda}
          </div>
        )}

        {/* Bottom Link */}
        <div className="border-t border-gray-800 mt-8 pt-6 text-center">
          <p className="text-gray-500 text-sm">
            Already have an account?{" "}
            <Link to="/login" className="text-yellow-400 hover:underline">
              Sign In
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;