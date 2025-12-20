import React, { createContext, useEffect, useState } from 'react'
import { getLoggedDataApi } from '../Survices/Survices';


export const AuthContext = createContext()

export default function AuthContextProvider( {children}) {
  const[userData,setUserData]=useState(null)
  
   const [isLoggedIn,setIsLoggedIn]=useState(localStorage.getItem('token')!=null)
 
 
   async function getLoggedData() {
    const data = await getLoggedDataApi();
    if (data.message == "success") {
    setUserData(data.user)  
      
    
   
     
    }
  }
useEffect(()=>{
 if(isLoggedIn){ getLoggedData()}
},[isLoggedIn])
  

  return (
   <AuthContext.Provider value={{isLoggedIn , setIsLoggedIn,userData,setUserData}} >
        {children}
    </AuthContext.Provider>
  )
}







