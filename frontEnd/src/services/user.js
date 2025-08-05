import { api } from "../configs/api";

const getUserProfile = async () => {
  try {
    const response = await api.get("/user/whoami");
    console.log(response);
    return response.data;
  } catch (error) {
    throw error;
  }
};

const getPostList = () => api.get("/post/my");
const getAllPost = () => api.get("");

export { getUserProfile, getPostList, getAllPost };
