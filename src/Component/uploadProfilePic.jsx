import React, { useState } from 'react'
import { profilePicApi } from '../Survices/Survices';
import { addToast } from '@heroui/toast';

export default function uploadProfilePic() {
  const [imagePreview, setImagePreview] = useState(null);
  const [newImage, setNewImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  async function handleUpload() {
    if (!newImage) return;

    setIsUploading(true);
    const result = await profilePicApi(newImage);
    
    if (result.message === "success") {
      addToast({ title: "Profile Picture Updated", color: "success" });
      // refresh user data if needed
    } else {
      addToast({ title: "Upload Failed", color: "danger" });
    }

    setIsUploading(false);
  }

  return (
    <div className="p-4">
      <label className="block mb-2 font-medium">Upload Profile Picture</label>

      <input
        type="file"
        accept="image/*"
        onChange={(e) => {
          const file = e.target.files[0];
          if (file) {
            setNewImage(file);
            setImagePreview(URL.createObjectURL(file));
          }
        }}
      />

      {imagePreview && (
        <img
          src={imagePreview}
          alt="preview"
          className="w-32 h-32 rounded-full object-cover my-3"
        />
      )}

      <button
        onClick={handleUpload}
        disabled={isUploading || !newImage}
        className="bg-blue-600 text-white px-4 py-2 rounded"
      >
        {isUploading ? "Uploading..." : "Save"}
      </button>
    </div>
  );
}