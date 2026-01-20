import React, { useContext } from 'react'
import { Navigate } from 'react-router-dom'
import { AuthContext } from '../Context/AuthContextProvider'
import LogIn from '../Pages/LogIn'

export default function ProtectedRoute({children}) {
  
const{isLoggedIn}=useContext(AuthContext)


return isLoggedIn ? children : <Navigate to={"/login"}/>
}
