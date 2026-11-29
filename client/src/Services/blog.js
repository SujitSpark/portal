
import axiosJWT from "./axiosJWT";
const axios = require("axios").default;

export const getBlog = async (page, limit, searchData) => {
  return await axios({
    method: "GET",
    url: `/api/v1/blog/all?page=${page}&limit=${limit}&searchField=${searchData}`,
  });
};

export const getMyBlog = async (page, limit) => {
  return await axiosJWT({
    method: "GET",
    url: `/api/v1/blog/my?page=${page}&limit=${limit}`,
  });
};

export const singleBlog = async (slug) => {
  return await axios({
    method: "GET",
    url: ` /api/v1/blog/${slug}`,
  });
};

export const createBlog = async (form) => {
  return await axiosJWT({
    method: "POST",
    url: ` /api/v1/blog/`,
    data: form,
  });
};

export const createNotification = async (blogData) => {
  return await axiosJWT({
    method: "POST",
    url: `/api/v1/notification/createNotification/?feature=${"Blog"}`,
    data : blogData
  });
};

export const deleteBlog = async (slug) => {
  return await axiosJWT({
    method: "DELETE",
    url: ` /api/v1/blog/${slug}`,
  });
};

export const updateBlog = async (form, slug) => {
  return await axiosJWT({
    method: "PUT",
    url: ` /api/v1/blog/${slug}`,
    data: form,
  });
};

export const commentBlog = async (data, slug) => {
  return await axiosJWT({
    method: "POST",
    url: ` /api/v1/blog/comment/${slug}`,
    data: {
      message: data.message,
    },
  });
};

export const deleteComment = async (id, slug) => {
  return await axiosJWT({
    method: "DELETE",
    url: ` /api/v1/blog/deletecomment/${slug}`,
    data: {
      id: id,
    },
  });
};

export const likes = async (isLike, title) => {
  return await axiosJWT({
    method: "PUT",
    url: ` /api/v1/blog/likes/${title}`,
    data: {
      isLike: isLike,
    },
  });
};

export const deleteNotification = async (slug) => {
  return await axiosJWT({
    method: "DELETE",
    url: `/api/v1/notification/${slug}`,
  });
};