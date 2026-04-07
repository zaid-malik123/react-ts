import {Routes, Route} from "react-router-dom"
import Home from "../pages/Home"
import Login from "../pages/Login"
import SignUp from "../pages/SignUp"
import ProtectedRoute from "../components/ProtectedRoute"

const AppRoutes = () => {
  return (
    <div>

        <Routes>
            <Route element={<ProtectedRoute/>}>
            <Route path="/" element={<Home/>}></Route>
            </Route>
            <Route path="/login" element={<Login/>}></Route>
            <Route path="/signup" element={<SignUp/>}></Route>


        </Routes>
    </div>
  )
}

export default AppRoutes