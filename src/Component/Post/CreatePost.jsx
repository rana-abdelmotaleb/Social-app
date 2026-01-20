import React, { useState } from "react";
import { CreatePostApi } from "../../Survices/Survices";
export default function CreatePost({ callBack }) {


  const [showForm, setShowForm] = useState(false);
  const [isPostSubmitting, setIsPostSubmitting] = useState(false);
  const [formContent, setFormContent] = useState("");
  const [formImage, setFormImage] = useState(null);
  const [imagepreview, setImagepreview] = useState("");



  async function handleCreatePost(e) {
    setIsPostSubmitting(true);
    e.preventDefault();

    const formData = new FormData();
    if (formContent.trim() == "" && formImage == null) {
      return;
    }
    if (formContent != "") {
      formData.append("body", formContent);
    }
    if (formImage != null) {
      formData.append("image", formImage);
    }
    const data = await CreatePostApi(formData);
    if (data.message == "success") {
      await callBack();
      setIsPostSubmitting(false);
      console.log(data);
      handleRemoveImage();
      setFormContent("");
      setShowForm(false)
    }
  }
  function handleImagePost(e) {
    if (e.target.files[0]) {
      setFormImage(e.target.files[0]);
      setImagepreview(URL.createObjectURL(e.target.files[0]));
    }
  }
  function handleRemoveImage() {
    document.querySelector("#imageSelected").value = "";
    setFormImage(null);
    setImagepreview("");
  }

  return (
    <div className="bg-white dark:bg-[#0d0e14] rounded-lg shadow-md p-6 my-6 max-sm:my-2">
      {showForm ? (
        <form className="space-y-4" onSubmit={handleCreatePost}>
          {/* Caption Input */}
          <div>
            <textarea disabled={isPostSubmitting}
              value={formContent}
              onChange={(e) => setFormContent(e.target.value)}
              autoFocus
              placeholder="What's on your mind?"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
              rows="3"
            />
          </div>

          {/* Image Preview */}
          {imagepreview && (
            <div className="relative">
              <img
                src={imagepreview} // تأكد من تعريف img في state أو props
                alt="Preview"
                className="w-full h-64 object-contain rounded-lg "
              />
              <button
                onClick={handleRemoveImage}
                type="button"
                className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-2 hover:bg-red-600 transition duration-200"
              >
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          )}

          {/* Action Buttons */}
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              {/* Image Upload Button */}
              <label className="cursor-pointer text-gray-600 hover:text-blue-600 transition duration-200">
                <input
                  onChange={handleImagePost}
                  id="imageSelected"
                  type="file"
                  accept="image/*"
                  className="hidden"
                />
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span className="text-sm font-medium dark:text-white/70">Photo</span>
                </div>
              </label>
            </div>

            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowForm(false)}
                type="button"
                className="px-4 py-2 text-gray-600 dark:text-white dark:bg-[#545454] rounded-sm hover:text-gray-800 transition duration-200 disabled:opacity-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                disabled={
                  (formContent.trim() == "" && formImage == null) ||
                  isPostSubmitting
                }
                type="submit"
                className="bg-blue-600 cursor-pointer text-white px-6 py-2 rounded-md hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition duration-200"
              >
                {isPostSubmitting ? (
                  <span className="flex items-center space-x-2">
                    <svg
                      className="animate-spin h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      ></circle>
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                      ></path>
                    </svg>
                    <span>Posting...</span>
                  </span>
                ) : (
                  "post"
                )}
              </button>
            </div>
          </div>
        </form>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="w-full cursor-pointer text-left text-gray-500 hover:text-gray-700 bg-gray-100 dark:bg-[#545454] dark:text-gray-400 rounded-lg px-4 py-3 transition duration-200"
        >
          Whats On Your Mind ? Share a Post...
        </button>
      )}
    </div>
  );
}
