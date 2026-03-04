import axios from "axios";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const LoginRegister = () => {

  const navigate = useNavigate()

  const [data, setData] = useState({ email: "", password: "" })
  const [errorda, setErrorda] = useState("")
  const [loading, setLoading] = useState(false)

  const handlechange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value })
    setErrorda("")
  }

  const handlesumbit = async (e) => {
    e.preventDefault()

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
      setLoading(true)
      const res = await axios.post("http://localhost:5000/api/demo/login", data)
      alert(res.data.msg)
      setData({ email: "", password: "" })
      setErrorda("")
      navigate("/")
    } catch (error) {
      setErrorda(error.response?.data?.msg || "Something went wrong, try again")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center px-6 text-white">

      {/* Background Glow Effects */}
      <div className="absolute w-96 h-96 bg-yellow-400 opacity-10 blur-3xl rounded-full top-20 right-20"></div>
      <div className="absolute w-96 h-96 bg-orange-500 opacity-10 blur-3xl rounded-full bottom-20 left-20"></div>

      <div className="relative w-full max-w-md bg-[#1b1b1b] border border-gray-800 rounded-3xl p-10 shadow-2xl">

        {/* Heading */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-serif mb-3">
            Welcome <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Back</span>
          </h1>
          <p className="text-gray-400 text-sm">
            Sign in to continue exploring our collection
          </p>
          <div className="w-16 h-[2px] bg-yellow-400 mx-auto mt-4"></div>
        </div>

        {/* Form */}
        <form onSubmit={handlesumbit} className="flex flex-col gap-6">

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
            disabled={loading}
            className="mt-4 bg-gradient-to-r from-yellow-400 to-orange-500 text-black py-3 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg disabled:opacity-70"
          >
            {loading ? "Signing in..." : "Login →"}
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
            Don't have an account?{" "}
            <Link to="/register" className="text-yellow-400 hover:underline">
              Register
            </Link>
          </p>
        </div>

      </div>
    </div>
  );
};

export default LoginRegister;