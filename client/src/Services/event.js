import axiosJWT from "./axiosJWT";
const axios = require("axios").default;

export const getEvent = (page, limit) => {
  return axios({
    method: "GET",
    url: `/api/v1/events/all?page=${page}&limit=${limit}`,
  });
};

export const getMyEvent = (page, limit) => {
  return axiosJWT({
    method: "GET",
    url: `/api/v1/events/my?page=${page}&limit=${limit}`,
  });
};

export const eachEvent = (slug) => {
  return axios({
    method: "GET",
    url: `/api/v1/events/${slug}`,
  });
};

export const deleteEvent = (eventName) => {
  return axiosJWT({
    method: "DELETE",
    url: `/api/v1/events/${eventName}`,
  });
};

export const deleteTMLEvent = (eventName) => {
  return axiosJWT({
    method: "DELETE",
    url: `/api/v1/tml/deleteTml/${eventName}`,
  });
};

export const createEvent = async (form) => {
  return axiosJWT({
    method: "POST",
    url: `/api/v1/events/`,
    data: form,
  });
}; 

export const createTmlEvent = async (form) => {
  return axiosJWT({
    method: "POST",
    url: `/api/v1/tml`,
    data: form,
  });
};  

export const createNotification = async (eventData) => {
  return await axiosJWT({
    method: "POST",
    url: `/api/v1/notification/createNotification?feature=${"Event"}`,
    data : eventData
  });
};

export const createEventDate = async (eventData) => {
  return await axiosJWT({
    method: "POST",
    url: `/api/v1/academicCalendar/createEventDate`,
    data : eventData
  });
};

export const addWinner = async (winners, eventName) => {
  return axiosJWT({
    method: "POST",
    url: `/api/v1/events/${eventName}`,
    data: { winners },
  });
};

export const updateEvent = async (form, slug) => {
  return axiosJWT({
    method: "PUT",
    url: `/api/v1/events/${slug}`,
    data: form,
  });
};

export const updateTmlEvent = async (form, slug) => {
  return axiosJWT({
    method: "PUT",
    url: `/api/v1/tml/${slug}`,
    data: form,
  });
};

export const deleteWinner = async (winner, slug) => {
  return axiosJWT({
    method: "DELETE",
    url: `/api/v1/events/winner/${slug}`,
    data: winner,
  });
};

export const deleteNotification = async (slug) => {
  return await axiosJWT({
    method: "DELETE",
    url: `/api/v1/notification/${slug}`,
  });
};