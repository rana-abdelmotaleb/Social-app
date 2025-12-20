import React, { useContext, useState } from "react";
import CardHeader from "./Post/CardHeader";
import { addToast, Input, useDisclosure } from "@heroui/react";
import { AuthContext } from "../Context/AuthContextProvider";
import { deleteCommentApi, updateCommentApi } from "../Survices/Survices";
import CardDropDown from "./Post/CardDropDown";
import ModalComponent from "./Post/ModalComponent";
import { formatTime } from "./formatTime";

export default function Comment({ comment, callBack }) {
  const { isOpen, onOpen, onOpenChange } = useDisclosure();
  const { userData } = useContext(AuthContext);
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditting, setIsEditting] = useState(false);
  const [isUpdating, setIsUpdating] = useState(false);
  const [newCommentEdit, setNewCommentEdit] = useState(comment.content);

  async function handleDeleteComment(onClose) {
    setIsDeleting(true);
    const data = await deleteCommentApi(comment._id);
    if (data.message == "success") {
      console.log(data);
      await callBack();
      setIsDeleting(false);
      onClose();
      addToast({
        title: "Comment Deleted Successful",
        timeout: 2000,
        color: "success",
      });
    }
  }
  async function handleUpdateComment() {
    setIsUpdating(true);
    const data = await updateCommentApi(comment._id, newCommentEdit);
    if (data.message == "success") {
      await callBack();
      setIsUpdating(false);
      addToast({
        title: "Comment Update Successful",
        timeout: 2000,
        color: "success",
      });
      setIsEditting(false);
    }
  }

  return (
    <>
      <div className="w-full h-16  items-center flex justify-between ">
        <CardHeader
          Avatar={comment.commentCreator.photo}
          userName={comment.commentCreator.name}
           time={formatTime(comment.createdAt)} 
        />
        {comment.commentCreator._id == userData._id && (
          <CardDropDown onOpen={onOpen} setIsEditting={setIsEditting} />
        )}
      </div>

      {isEditting ? (
        <div className="ms-12 pt-2">
          <Input
            disabled={isUpdating}
            value={newCommentEdit}
            onChange={(e) => setNewCommentEdit(e.target.value)}
            variant="bordered"
          />

          <div className="mt-2 flex justify-end gap-2">
            {/* Cancel Button */}
            <button
              onClick={() => setIsEditting(false)}
              className="flex items-center justify-center p-1 bg-red-500 rounded-xl cursor-pointer
        hover:bg-red-600 transition-all duration-300 text-white"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-6 w-6"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>

            {/* Update Button with Loading */}
            <button
              onClick={handleUpdateComment}
              disabled={isUpdating || newCommentEdit.trim().length < 2}
              className={`flex items-center justify-center p-1 rounded-xl transition-all duration-300 text-white
  ${
    isUpdating || newCommentEdit.trim().length < 2
      ? "bg-gray-400 cursor-not-allowed opacity-60"
      : "bg-yellow-500 hover:bg-yellow-600 cursor-pointer"
  }`}
            >
              {isUpdating ? (
                <i className="fa-solid fa-spinner fa-spin text-xl"></i>
              ) : (
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      ) : (
        <p className="ms-12 pt-2">{comment.content}</p>
      )}

      <ModalComponent
        isOpen={isOpen}
        onOpenChange={onOpenChange}
        deleteFunction={handleDeleteComment}
        isDeleting={isDeleting}
        title={"Comment"}
      />
    </>
  );
}
