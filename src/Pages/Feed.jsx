import React, { useContext, useEffect, useState } from "react";
import { getAllPostsApi } from "../Survices/Survices";
import Loading from "./Loading";
import Post from "../Component/Post";
import CreatePost from "../Component/Post/CreatePost";

export default function Feed() {
  const [posts, setPosts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  async function getAllPosts() {
    const data = await getAllPostsApi();
    if (data.message == "success") {
      setPosts(data.posts);
      setIsLoading(false);
    }
  }

  useEffect(() => {
    getAllPosts();
  }, []);
  return (
    <div className="grid gap-3 max-w-2xl container mx-auto max-sm:px-4">
      {isLoading ? (
        <Loading />
      ) : (
        <>
          <CreatePost callBack={getAllPosts} />
          {posts.map((post) => (
            <Post
              callBack={getAllPosts}
              key={post.id}
              post={post}
              commentLimit={1}
            />
          ))}
        </>
      )}
    </div>
  );
}
