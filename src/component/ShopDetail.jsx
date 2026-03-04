import { useNavigate, useParams } from "react-router-dom"
import { useState } from "react"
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

const ShopDetail = () => {

  const navigate = useNavigate()
  const { id } = useParams()

  const movelogin = () => {
    navigate("/login")
  }

  const [data] = useState([
    { id: 1, imagess: image11, price: "Rs. 25,000", para: "Model Million", title: "Minimal artistic sculpture crafted for premium interiors." },
    { id: 2, imagess: image12, price: "Rs. 67,000", para: "Jermon Drama", title: "Luxury wall art blending architecture and emotion." },
    { id: 3, imagess: image13, price: "Rs. 17,000", para: "American William", title: "Timeless handcrafted decorative sculpture." },
    { id: 4, imagess: image14, price: "Rs. 56,000", para: "Kuvaith Jara", title: "Bold artistic design for modern interiors." },
    { id: 5, imagess: image15, price: "Rs. 79,000", para: "Dubai Saroba", title: "Premium designer showpiece with elegance." },
    { id: 6, imagess: image16, price: "Rs. 45,000", para: "Indian Mustach", title: "Classic artistic expression with fine detailing." },
    { id: 7, imagess: image17, price: "Rs. 33,000", para: "Estanbul Jakkooo", title: "Architectural interior masterpiece." },
    { id: 8, imagess: image18, price: "Rs. 58,000", para: "Bracil Noideo", title: "Creative modern artwork for bold spaces." },
    { id: 9, imagess: image19, price: "Rs. 28,000", para: "Nature Throttling", title: "Nature-inspired premium decor piece." },
    { id: 10, imagess: image20, price: "Rs. 87,000", para: "Luxury Form", title: "Exclusive handcrafted luxury sculpture." }
  ])

  const product = data.find((item) => item.id === Number(id))

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0f0f0f] flex items-center justify-center text-white">
        <p className="text-2xl font-serif">Product not found</p>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-[#0f0f0f] text-white px-6 py-20">

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

    
        <div>
          <img
            src={product.imagess}
            alt={product.para}
            className="rounded-3xl shadow-2xl hover:scale-105 transition duration-500"
          />
        </div>

        
        <div>

          <p className="text-yellow-400 text-lg font-semibold mb-4">
            {product.price}
          </p>

          <h1 className="text-4xl font-serif mb-6">
            {product.para}
          </h1>

          <p className="text-gray-400 leading-relaxed mb-10">
            {product.title}
          </p>

          <div className="flex gap-6 flex-wrap">

            <button
              onClick={movelogin}
              className="bg-gradient-to-r from-yellow-400 to-orange-500 text-black px-10 py-4 rounded-full font-semibold hover:scale-105 transition duration-300 shadow-lg"
            >
              Login to Purchase →
            </button>

            <button
              onClick={() => navigate("/shop")}
              className="border border-yellow-400 text-yellow-400 px-10 py-4 rounded-full hover:bg-yellow-400 hover:text-black transition duration-300"
            >
              Back to Shop
            </button>

          </div>

        </div>

      </div>


    </div>
  )
}

export default ShopDetail