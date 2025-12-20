import React from 'react'
import placeholderImg from "./../../assets/placeholder.jpg";

export default function CardHeader({Avatar ,userName,time}) {
  return (
    <div className="flex">
          <img  onError={(e) => (e.target.src = placeholderImg)} className=" rounded-full w-10 h-10 mr-3" src={Avatar}  />
          <div>    
            <h3 className="text-md font-semibold ">{userName}</h3>
            <p className="text-xs text-gray-500">{time}</p>
          </div>
        </div>
  )
}
