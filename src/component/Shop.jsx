import { useState } from "react"
import { Link } from "react-router-dom"
import image11 from "../assets/image11.jpg"
import image12 from "../assets/image12.jpg"
import image13 from "../assets/image13.jpg"
import image14 from "../assets/image14.jpg"
import image15 from "../assets/image15.jpg"
import image16 from "../assets/image16.jpg"
import image17 from "../assets/image17.jpg"
import image18 from "../assets/image18.jpg"
import image19 from "../assets/image19.jpg"
import image20 from "../assets/image20.jpg"
import image21 from "../assets/image21.jpg"
import image22 from "../assets/image22.jpg"

const Shop = () => {

  const [data] = useState([
    { id: 1, imagess: image11, price: "Rs. 25,000", para: "Model Million", title: "Minimal artistic sculpture for premium interiors" },
    { id: 2, imagess: image12, price: "Rs. 67,000", para: "Jermon Drama", title: "Modern wall art crafted with elegance" },
    { id: 3, imagess: image13, price: "Rs. 17,000", para: "American William", title: "Luxury handcrafted decorative piece" },
    { id: 4, imagess: image14, price: "Rs. 56,000", para: "Kuvaith Jara", title: "Bold artistic expression for modern spaces" },
    { id: 5, imagess: image15, price: "Rs. 79,000", para: "Dubai Saroba", title: "Premium designer interior sculpture" },
    { id: 6, imagess: image16, price: "Rs. 45,000", para: "Indian Mustach", title: "Classic timeless handcrafted art" },
    { id: 7, imagess: image17, price: "Rs. 33,000", para: "Estanbul Jakkooo", title: "Architectural luxury showpiece" },
    { id: 8, imagess: image18, price: "Rs. 58,000", para: "Bracil Noideo", title: "Creative expressive modern art" },
    { id: 9, imagess: image19, price: "Rs. 28,000", para: "Nature Throttling", title: "Inspired by nature & elegance" },
    { id: 10, imagess: image20, price: "Rs. 87,000", para: "Luxury Form", title: "Exclusive premium design sculpture" }, 
    { id: 11, imagess: image21, price: "Rs. 46,000", para: "Golden Touch", title: "Hand-polished premium artwork" },
    { id: 12, imagess: image22, price: "Rs. 77,000", para: "Royal Essence", title: "Sophisticated architectural decor" }
  ])

  return (
    <div className="bg-[#0f0f0f] text-white min-h-screen">

      {/* ===== HEADER SECTION ===== */}
      <div className="text-center py-20 px-6">
        <h1 className="text-5xl font-serif mb-4">
          Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-500">Collection</span>
        </h1>
        <p className="text-gray-400 max-w-2xl mx-auto">
          Discover handcrafted sculptures and premium interior masterpieces curated for luxury living.
        </p>
        <div className="w-24 h-[2px] bg-yellow-400 mx-auto mt-6"></div>
      </div>

      {/* ===== PRODUCT GRID ===== */}
      <div className="px-6 md:px-16 pb-24">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">

          {data.map((e) => (
            <div
              key={e.id}
              className="bg-[#1b1b1b] rounded-3xl overflow-hidden shadow-xl hover:-translate-y-4 transition duration-500 group"
            >

              {/* Image Section */}
              <div className="relative overflow-hidden">
                <img
                  src={e.imagess}
                  alt={e.para}
                  className="w-full h-64 object-cover group-hover:scale-110 transition duration-700"
                />

                {/* Price Badge */}
                <div className="absolute top-4 right-4 bg-yellow-400 text-black px-4 py-1 text-sm font-semibold rounded-full shadow-md">
                  {e.price}
                </div>
              </div>

              {/* Content Section */}
              <div className="p-6">

                <h2 className="text-xl font-serif mb-3 group-hover:text-yellow-400 transition">
                  {e.para}
                </h2>

                <p className="text-gray-400 text-sm mb-6">
                  {e.title}
                </p>

                <Link
                  to={`/data/${e.id}`}
                  className="inline-block w-full text-center border border-yellow-400 text-yellow-400 py-2 rounded-full hover:bg-yellow-400 hover:text-black transition duration-300"
                >
                  View Details →
                </Link>

              </div>
            </div>
          ))}

        </div>
      </div>

      {/* ===== BOTTOM CALL TO ACTION ===== */}
      <div className="text-center pb-20">
        <h2 className="text-3xl font-serif mb-6">
          Looking for Custom Designs?
        </h2>
        <Link
          to="/contact"
          className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-10 py-4 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg"
        >
          Contact Our Team
        </Link>
      </div>

    </div>
  )
}

export default Shop