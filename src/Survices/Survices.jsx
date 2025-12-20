import axios from "axios";
//  sign up api
export async function registerationApi(formData) {
  try {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/users/signup",
      formData
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
// login api
export async function logInApis(formData) {
  try {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/users/signin",
      formData
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
// get Logged Data api
export async function getLoggedDataApi() {
  try {
    const { data } = await axios.get(
      "https://linked-posts.routemisr.com/users/profile-data",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
      
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
//  get all posts api
export async function getAllPostsApi(page = 1) {
  try {
    const { data } = await axios.get(
      "https://linked-posts.routemisr.com/posts",
      {
        headers: {
          token: localStorage.getItem("token"),
        },
        params: {
          limit: 40,
          page,
          sort: "-createdAt",
        },
      }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
//  get single posts api
export async function getSinglePostsApi({ id }) {
  try {
    const { data } = await axios.get(
      "https://linked-posts.routemisr.com/posts/" + id,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
//  create a post api
export async function CreatePostApi(formData) {
  try {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/posts",
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
//  create a comment api
export async function CreateCommentApi(commentContent, id) {
  try {
    const { data } = await axios.post(
      "https://linked-posts.routemisr.com/comments",
      {
        content: commentContent,
        post: id,
      },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
//  delete posts api
export async function deletePostsApi(id) {
  try {
    const { data } = await axios.delete(
      "https://linked-posts.routemisr.com/posts/" + id,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
//  delete comment api
export async function deleteCommentApi(id) {
  try {
    const { data } = await axios.delete(
      "https://linked-posts.routemisr.com/comments/" + id,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
//  update comment api
export async function updateCommentApi(id, dataForm) {
  try {
    const { data } = await axios.put(
      "https://linked-posts.routemisr.com/comments/" + id,
      {
        content: dataForm,
      },
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}

//  update Post api
export async function updatePostApi(formData, id) {
  try {
    const { data } = await axios.put(
      "https://linked-posts.routemisr.com/posts/" + id,
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
        },
      }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
//  update profile pic api
export async function profilePicApi(profileImage) {
  const formData = new FormData();
  formData.append("photo", profileImage);

  try {
    const { data } = await axios.put(
      "https://linked-posts.routemisr.com/users/upload-photo",
      formData,
      {
        headers: {
          token: localStorage.getItem("token"),
          "Content-Type": "multipart/form-data",
        },
      }
    );
    return data;
  } catch (error) {
    return error.response ? error.response.data : error.message;
  }
}
