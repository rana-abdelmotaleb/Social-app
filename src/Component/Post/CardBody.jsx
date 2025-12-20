import React from "react";

export default function CardBody({ AvatarPost, caption }) {


   

  return (
    <>
   
          <p>{caption}</p>
          {AvatarPost && (
            <img
              src={AvatarPost}
              className="w-full object-contain mt-2 h-100"
              alt=""
            />
          )}
        </>
      
  );
}
