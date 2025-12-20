import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import { getSinglePostsApi } from '../Survices/Survices';
import Post from '../Component/Post';
import SingleLoading from './SingleLoading';


export default function PostDEtails() {
  const[post,setPost]= useState(null)
  const[isLoading,setIsLoading]= useState(true )
  
  const x = useParams()

   async function getSinglePosts() {
    const data = await getSinglePostsApi(x);
    if(data.message == "success"){
      setPost(data.post)
      setIsLoading(false)
    }
  }
  useEffect(()=>{getSinglePosts()},[])

  return (
   <div className='max-w-3xl container mx-auto'>
  {isLoading ? (
    <SingleLoading />
  ) : (
    post && <Post post={post}  callBack={getSinglePosts} />
  )}




</div>

  )
}
