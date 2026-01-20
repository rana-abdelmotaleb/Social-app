import React, { useContext, useEffect, useState } from "react";
import { getLoggedDataApi, profilePicApi } from "../Survices/Survices";
import { addToast } from "@heroui/toast";
import { AuthContext } from "../Context/AuthContextProvider";
import SingleLoading from "./SingleLoading";

export default function Profile() {
  const [imagePreview, setImagePreview] = useState(null);
  const [newImage, setNewImage] = useState(null);
  const [isUploading, setIsUploading] = useState(false);
  const { userData, setUserData } = useContext(AuthContext);
  const [isLoading, setIsLoading] = useState(true);
const formatDate = (isoString) => {
  if (!isoString) return "Not set";
  const date = new Date(isoString);
  const day = String(date.getDate()).padStart(2, "0");
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const year = date.getFullYear();
  return `${day}-${month}-${year}`;
};
useEffect(() => {
  async function fetchUserData() {
    setIsLoading(true);
    try {
      const data = await getLoggedDataApi();
      if (data?.message === "success") {
        setUserData(data.user);
      }
    } catch (err) {
      console.error(err);
    }
    setIsLoading(false);
  }

  fetchUserData();
}, []);
  useEffect(() => {
    if (userData) setIsLoading(false);
  }, [userData]);

  async function handleUpload() {
  if (!newImage) return;

  setIsUploading(true);

  try {
   
    const result = await profilePicApi(newImage);

    if (result?.message === "success") {
    // addToast({ title: "Something went wrong", color: "danger" });

      // بعد الرفع، جلب البيانات الجديدة من السيرفر
      const updatedData = await getLoggedDataApi();
      if (updatedData?.message === "success") {
        setUserData(updatedData.user); // تحديث الـ context بالبيانات الجديدة

      }

      // إعادة تعيين الـ preview وملف الصورة
      setImagePreview(null);
      setNewImage(null);
    } 
  } catch (error) {
              addToast({ title: "Profile Picture Updated", color: "success" });
  }

  setIsUploading(false);
}


  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-screen animate-pulse">
        <SingleLoading />
      </div>
    );
  }

  const profileImage = imagePreview || userData?.photo || "/default-avatar.png";

 return (
  <div className="flex items-center justify-center  py-20 px-4 bg-gray-100 dark:bg-black">
    <div className="bg-white dark:bg-[#1D1F22] shadow-lg rounded-xl py-6 px-5 transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
      
      {/* صورة البروفايل */}
      <div className="photo-wrapper p-2 ">
        <img
          className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-gray-200 shadow-md transition-transform duration-300 hover:scale-110"
          src={profileImage}
          alt="profile"
        />
      </div>

      {/* بيانات المستخدم */}
      <div className="p-3 text-center">
        <h3 className="text-2xl font-semibold leading-8 mb-2 transition-transform duration-300 hover:translate-y-1">
          {userData?.name || "User Name"}
        </h3>

        <div className="text-gray-700 dark:text-white/75 text-sm font-medium mb-4">
          {userData?.gender || "Gender not set"}
        </div>

        <table className="text-sm my-3 mx-auto w-full">
          <tbody>
            <tr className="hover:bg-gray-100 dark:hover:bg-gray-800  transition-colors rounded">
              <td className="px-2 py-2 font-semibold">Email</td>
              <td className="px-2 py-2">{userData?.email}</td>
            </tr>
            <tr className="hover:bg-gray-100 dark:hover:bg-gray-800  transition-colors rounded">
              <td className="px-2 py-2 font-semibold">Birthday</td>
              <td className="px-2 py-2">{formatDate(userData?.dateOfBirth)}</td>
            </tr>
          </tbody>
        </table>

        {/* تغيير الصورة */}
        <div className="mt-4">
          <label className="block text-sm font-medium dark:text-white/75 text-gray-800 mb-2">
            Change Profile Picture
          </label>

          <input
            type="file"
            accept="image/*"
            className="block w-full border border-gray-300 rounded-lg p-2 mb-3 focus:outline-none focus:ring-2 focus:ring-blue-400"
            onChange={(e) => {
              const file = e.target.files[0];
              if (file) {
                setNewImage(file);
                setImagePreview(URL.createObjectURL(file));
              }
            }}
          />

          <button
            onClick={handleUpload}
            disabled={isUploading || !newImage}
            className={`w-full py-2 rounded-lg font-medium transition-transform transform ${
              isUploading || !newImage
                ? "bg-gray-400 cursor-not-allowed text-gray-700"
                : "bg-blue-600 hover:bg-blue-700 hover:scale-105 text-white shadow-md"
            }`}
          >
            {isUploading ? "Uploading..." : "Save"}
          </button>
        </div>
      </div>
    </div>
  </div>
);

}
