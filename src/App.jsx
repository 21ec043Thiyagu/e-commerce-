import { Routes,Route } from "react-router-dom"
import Home from "./component/Home"
import Login from "./component/Login"
import Nav from "./component/Nav"
import Shop from "./component/Shop"
import Contact from "./component/Contact"
import ShopDetail from "./component/ShopDetail"
import LoginRegister from "./component/LoginRegister"


const App = () => {
  return (
 <>
 
<Nav/>

<Routes>

<Route path="/"  element={<Home/>}  />
<Route path="shop"  element={<Shop/>}  />
<Route path="login"  element={<Login/>}  />
<Route path="contact" element={<Contact/>}  />
<Route path="/data/:id" element={<ShopDetail/>} />
<Route  path="/loginregister" element={<LoginRegister/>} />
</Routes>

{/* <Routes>

<Route path="/" element={<Shop/>} />


</Routes> */}
 
 </>
  )
}

export default App
