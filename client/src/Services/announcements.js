import axiosJWT from "./axiosJWT";

export const getAllAnnouncement = async (searchData,branch,year,page,limit,isInternship) => {
  return await axiosJWT({
    method: "GET",
    url: `/api/v1/announcements/all?page=${page}&limit=${limit}&branch=${branch}&year=${year}&searchField=${searchData}&isInternship=${isInternship}`
  });
};

export const getMyAnnouncement = async (page,limit) => {
  return await axiosJWT({
    method: "GET",
    url: `/api/v1/announcements/my?page=${page}&limit=${limit}`
  });
};

export const deleteAnnouncement = async (slug) => {
  return await axiosJWT({
    method: "DELETE",
    url: `/api/v1/announcements/${slug}`
  });
};

export const createAnnouncement = async (form) => {
  return await axiosJWT({
    method: "POST",
    url: `/api/v1/announcements/`,
    data: form,
    headers: {
      'Content-Type' : 'multipart/form-data'
    },
  });
};

export const createNotification = async (data) => {
  return await axiosJWT({
    method: "POST",
    url: `/api/v1/notification/createNotification?feature=${"Announcement"}`,
    data: data,
  });
};

export const updateAnnouncement = async (form,slug) => {
  return await axiosJWT({
    method: "PUT",
    url: `/api/v1/announcements/${slug}`,
    data: form,
    headers: {
      'Content-Type' : 'multipart/form-data'
    },
  });
};

export const singleAnnouncement = async (slug) => {
  return await axiosJWT({
    method: "GET",
    url: `/api/v1/announcements/${slug}`
  });
};

export const deleteNotification = async (slug) => {
  return await axiosJWT({
    method: "DELETE",
    url: `/api/v1/notification/${slug}`,
  });
};