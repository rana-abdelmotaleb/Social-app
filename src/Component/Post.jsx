import React, { useContext, useEffect, useState } from "react";
import Comment from "./Comment";
import CardHeader from "./Post/CardHeader";
import CardBody from "./Post/CardBody";
import CardFooter from "./Post/CardFooter";
import PostActions from "./Post/PostActions";
import { addToast, useDisclosure } from "@heroui/react";
import { CreateCommentApi, deletePostsApi, updatePostApi } from "../Survices/Survices";
import { AuthContext } from "../Context/AuthContextProvider";
import CardDropDown from "./Post/CardDropDown";
import ModalComponent from "./Post/ModalComponent";
import { useNavigate } from "react-router-dom";
import { formatTime } from "./formatTime";

export default function Post({ post, commentLimit, callBack }) {
  const [isDeleting, setIsDeleting] = useState(false);
  const navigate = useNavigate();
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { userData } = useContext(AuthContext);
  const [commentContent, setCommentContent] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [visableComment, setVisableComment] = useState(2);

  // Edit Post States
  const [isEditting, setIsEditting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [newpostEdit, setNewpostEdit] = useState(post.body);
  const [newimageEdit, setNewimageEdit] = useState(null); // File object
  const [imagePreview, setImagePreview] = useState(post.image ?? null); // URL

  useEffect(() => {
    setNewpostEdit(post.body);
    setImagePreview(post.image ?? null);
    setNewimageEdit(null);
  }, [post]);

  // ========================== Comments ==========================
  function handleComment() {
    setTimeout(() => setVisableComment(visableComment + 5), 200);
  }

  async function handleCommentContent() {
    setIsLoading(true);
    const data = await CreateCommentApi(commentContent, post.id);
    if (data.message === "success") {
      await callBack?.();
      setCommentContent("");
    }
    setIsLoading(false);
  }

  // ========================== Delete Post ==========================
  async function handleDeletePost(onClose) {
    setIsDeleting(true);
    const data = await deletePostsApi(post.id);

    if (data.message === "success") {
      await callBack();
      setIsDeleting(false);
      onClose();
      addToast({ title: "Post Deleted Successful", timeout: 2000, color: "success" });
      setTimeout(() => navigate("/"), 500);
    }
  }

  // ========================== Update Post ==========================
  async function handleUpdatePost() {
    setIsUpdating(true);
    const formData = new FormData();

    if (newpostEdit.trim() !== "") formData.append("body", newpostEdit);

    if (newimageEdit instanceof File) {
      formData.append("image", newimageEdit);
    } else if (!imagePreview) {
      formData.append("removeImage", true); // flag to delete image
    }

    const data = await updatePostApi(formData, post.id);
    if (data.message === "success") {
      await callBack();
      addToast({ title: "Post Updated Successfully", timeout: 2000, color: "success" });
      setIsEditting(false);
    }
    setIsUpdating(false);
  }


  // ========================== UI ==========================
  return (
    <div className="dark:bg-[#1d1f22] bg-white  w-full rounded-md shadow-md h-auto py-3 px-3 my-5 max-sm:my-2">
      <div className="w-full h-16 items-center flex justify-between">
        <CardHeader Avatar={post.user.photo} userName={post.user.name}  time={formatTime(post.createdAt)}  />
        {post.user._id === userData._id && <CardDropDown setIsEditting={setIsEditting} onOpen={onOpen} />}
      </div>

{isEditting ? (
  <div className="w-full max-w-3xl mx-auto p-4 bg-white shadow-lg rounded-xl border border-gray-200 transition-all duration-500">
    {/* Textarea for editing post */}
    <textarea
      className="w-full h-36 p-4 border border-gray-300 rounded-xl resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400 transition-all duration-300 text-gray-800"
      value={newpostEdit}
      onChange={(e) => setNewpostEdit(e.target.value)}
      placeholder="Edit your post..."
    ></textarea>

    {/* Image Upload / Preview */}
    <div className="mt-4 relative">
  {imagePreview ? (
    // Case: Post already has image
    <div className="relative w-full h-56 rounded-xl overflow-hidden shadow-md hover:scale-105 transition-transform duration-300">
      <img
        src={imagePreview}
        alt="Preview"
        className="w-full h-full object-contain"
      />    

      {/* Small Upload Icon Overlay */}
      <label htmlFor="file-upload" className="absolute bottom-2 left-2 flex items-center justify-center p-2 bg-yellow-500 rounded-full cursor-pointer hover:bg-yellow-600 transition-all duration-300 text-white shadow-md">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4 16v2a2 2 0 002 2h12a2 2 0 002-2v-2M12 12v8M8 16l4-4 4 4" />
        </svg>
      </label>
      <input
        id="file-upload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
            setNewimageEdit(file);
            setImagePreview(URL.createObjectURL(file));
            addToast({
              timeout: 2000,
              color: "success",
              title: "Upload Image ✅",
              position: "top-left",
            });
          }
        }}
      />
    </div>
  ) : (
    // Case: Post has no image yet
    <label
      htmlFor="file-upload"
      className="flex flex-col items-center justify-center w-full h-56 border-2 border-dashed border-gray-300 rounded-xl cursor-pointer hover:border-yellow-400 transition-all duration-300 bg-gray-50 hover:bg-yellow-50"
    >
      <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-yellow-500 mb-2" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 15a4 4 0 004 4h10a4 4 0 004-4v-7a4 4 0 00-4-4H7a4 4 0 00-4 4v7z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M8 13l2 2 4-4" />
      </svg>
      <span className="text-gray-500 font-medium">Click or drag to upload image</span>
      <input
        id="file-upload"
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
            setNewimageEdit(file);
            setImagePreview(URL.createObjectURL(file));
            addToast({
              timeout: 2000,
              color: "success",
              title: "Upload Image ✅",
              position: "top-left",
            });
          }
        }}
      />
    </label>
  )}
</div>


    {/* Action Buttons */}
    <div className="flex justify-end mt-4 gap-3">
      {/* Cancel Button */}
      <button
        onClick={() => setIsEditting(false)}
        className="flex items-center justify-center p-2 bg-gray-300 rounded-xl cursor-pointer hover:bg-gray-400 transition-all duration-300 text-gray-700"
      >
        <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
        </svg>
      </button>

      {/* Update Button */}
      <button
        onClick={handleUpdatePost}
        disabled={isUpdating || newpostEdit.trim().length < 1}
        className={`flex items-center justify-center p-2 rounded-xl transition-all duration-300 text-white
          ${
            isUpdating || newpostEdit.trim().length < 1
              ? "bg-gray-400 cursor-not-allowed opacity-60"
              : "bg-yellow-500 hover:bg-yellow-600 cursor-pointer"
          }`}
      >
        {isUpdating ? (
          <i className="fa-solid fa-spinner fa-spin text-xl"></i>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2">
            <path strokeLinecap="round" strokeLinejoin="round" d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
          </svg>
        )}
      </button>
    </div>
  </div>
) : (
  <CardBody AvatarPost={post.image} caption={post.body} />
)}




      <CardFooter length={post.comments.length} />
      <PostActions postId={post.id} />

      <div className="flex items-center my-6">
        <div className="flex-1 flex items-center bg-gray-100 rounded-full px-4 py-3 border dark:bg-[#545454] dark:text-gray-400 dark:border-none border-gray-200 focus-within:ring-2 focus-within:ring-blue-400 dark:focus-within:ring-blue-700  transition">
          <input
            value={commentContent}
            onChange={(e) => setCommentContent(e.target.value)}
            type="text"
            placeholder="Write a comment..."
            className="flex-1 bg-transparent outline-none text-sm text-gray-700 dark:text-white  placeholder-gray-400 pr-3"
            disabled={isLoading}
          />
          {isLoading ? (
            <i className="fa-solid fa-spinner fa-spin text-blue-600 text-lg ml-2"></i>
          ) : (
            <i
              onClick={() => commentContent.trim().length >= 2 && handleCommentContent()}
              className={`fa-solid fa-paper-plane text-blue-600 text-lg ml-2 transition-colors duration-150 ${
                commentContent.trim().length < 2 ? "opacity-50 cursor-not-allowed pointer-events-none" : "cursor-pointer hover:text-blue-700"
              }`}
            ></i>
          )}
        </div>
      </div>

      {post.comments.slice(0, commentLimit ?? visableComment).map((comment) => (
        <Comment key={comment._id} callBack={callBack} comment={comment} />
      ))}

      {post.comments.length >= visableComment && !commentLimit && (
        <button onClick={handleComment} className="mx-auto block cursor-pointer text-sm text-blue-600 font-medium hover:underline hover:text-blue-700 transition">
          View more comments
        </button>
      )}

      <ModalComponent isOpen={isOpen} onOpenChange={onOpenChange} deleteFunction={handleDeletePost} isDeleting={isDeleting} title={"Post"} />
    </div>
  );
}
