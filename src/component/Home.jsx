import { useNavigate } from "react-router-dom";
import { useState } from "react";
import image1 from "../assets/image1.png";
import image2 from "../assets/image2.png";
import image3 from "../assets/image3.png";

const Home = () => {
  const navigate = useNavigate();
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Thank you for your message!");
    setFeedback("");
  };

  return (
    <div className="bg-[#0f0f0f] text-white overflow-hidden">

      {/* ================= HERO SECTION ================= */}
      <section className="relative min-h-screen flex flex-col justify-center px-8 md:px-20">

        <div className="absolute inset-0">
          <img
            src={image1}
            alt="Background"
            className="w-full h-full object-cover opacity-20"
          />
        </div>

        <div className="relative z-10 max-w-5xl">
          <p className="uppercase tracking-[8px] text-sm text-gray-400 mb-6">
            HeyRam Infrastructure
          </p>

          <h1 className="text-6xl md:text-7xl font-serif leading-tight mb-8">
            Redefining <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">
              Modern Interiors
            </span>
          </h1>

          <p className="text-gray-300 text-lg max-w-2xl mb-12 leading-relaxed">
            Where architecture meets art. We craft bold, timeless spaces
            through refined sculptures and expressive paintings.
          </p>

          <div className="flex gap-6 flex-wrap">
            <button
              onClick={() => navigate("/shop")}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-10 py-4 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg"
            >
              View Collection
            </button>

            <button
              onClick={() => navigate("/contact")}
              className="border border-gray-500 px-10 py-4 rounded-full hover:bg-white hover:text-black transition duration-300"
            >
              Connect With Us
            </button>
          </div>
        </div>

        <div className="absolute bottom-10 left-20 w-40 h-[2px] bg-gradient-to-r from-yellow-400 to-orange-500"></div>
      </section>


      {/* ================= FEATURE BLOCK ================= */}
      <section className="py-32 px-6 md:px-20 bg-[#141414]">

        <div className="grid md:grid-cols-2 gap-20 items-center">

          <div>
            <h2 className="text-4xl font-serif mb-8">
              Designed for <span className="text-yellow-400">Luxury Living</span>
            </h2>

            <p className="text-gray-400 leading-relaxed mb-8">
              Every masterpiece is created to elevate interiors —
              combining craftsmanship, emotion, and architectural precision.
            </p>

            <button
              onClick={() => navigate("/shop")}
              className="border border-yellow-400 text-yellow-400 px-8 py-3 rounded-full hover:bg-yellow-400 hover:text-black transition duration-300"
            >
              Explore Now →
            </button>
          </div>

          {/* ❌ Yellow box removed here */}
          <div className="relative group">
            <div className="w-full h-[420px] overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={image2}
                alt="Feature"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
            </div>
          </div>

        </div>
      </section>


      {/* ================= COLLECTION CARDS ================= */}
      <section className="py-32 px-6 md:px-20 bg-[#0f0f0f]">

        <div className="text-center mb-20">
          <h2 className="text-5xl font-serif mb-4">
            Our Creations
          </h2>
          <p className="text-gray-500">
            Curated collections built for impact & elegance
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-14">

          {[
            { img: image1, title: "Architectural Sculptures" },
            { img: image2, title: "Fine Wall Art" },
            { img: image3, title: "Custom Projects" }
          ].map((item, index) => (
            <div
              key={index}
              className="bg-[#1b1b1b] p-6 rounded-3xl shadow-xl hover:-translate-y-6 transition duration-500 group"
            >
              
              {/* ✅ Fixed Equal Image Size */}
              <div className="w-full h-[350px] overflow-hidden rounded-2xl">
                <img
                  src={item.img}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
              </div>

              <h3 className="text-2xl font-serif mt-6 mb-4">
                {item.title}
              </h3>

              <button
                onClick={() => navigate("/shop")}
                className="text-yellow-400 hover:underline"
              >
                Discover →
              </button>
            </div>
          ))}

        </div>
      </section>


      {/* ================= FEEDBACK ================= */}
      <section className="py-32 px-6 md:px-20 bg-[#141414] text-center">

        <h2 className="text-4xl font-serif mb-8">
          Share Your Vision
        </h2>

        <form
          onSubmit={handleSubmit}
          className="max-w-3xl mx-auto flex flex-col md:flex-row gap-6"
        >
          <input
            type="text"
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            placeholder="Tell us about your dream space..."
            className="flex-1 p-5 rounded-full bg-[#1f1f1f] border border-gray-700 focus:outline-none focus:border-yellow-400"
            required
          />

          <button className="bg-yellow-400 text-black px-12 py-5 rounded-full font-semibold hover:scale-105 transition duration-300">
            Submit
          </button>
        </form>

      </section>


      {/* ================= FOOTER ================= */}
      <footer className="bg-black py-16 text-center text-gray-500">
        <h3 className="text-white text-3xl font-serif mb-4">
          HeyRam Infrastructure
        </h3>
        <p className="mb-6">
          Luxury • Architecture • Timeless Design
        </p>
        <div className="w-24 h-[2px] bg-yellow-400 mx-auto mb-6"></div>
        <p className="text-sm">
          © 2026 HeyRam Infrastructure. All Rights Reserved.
        </p>
      </footer>

    </div>
  );
};

export default Home;