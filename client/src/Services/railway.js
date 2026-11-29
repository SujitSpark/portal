import axiosJWT from "./axiosJWT";

export const createApplication = async (form) => {
  return axiosJWT({
    method: "POST",
    url: `/api/v1/railway/`,
    data: form,
  });
};

export const acceptApplication = async (id) => {
  return axiosJWT({
    method: "POST",
    url: `/api/v1/railway/accept/${id}`,
  });
};

export const rejectApplication = async (id) => {
  return axiosJWT({
    method: "POST",
    url: `/api/v1/railway/reject/${id}`,
  });
};

export const deliveredApplication = async (id, formNo) => {
  return axiosJWT({
    method: "POST",
    url: `/api/v1/railway/delivered/${id}`,
    data: { formNo },
  });
};

export const getDeliveredApplication = (id) => {
  return axiosJWT({
    method: "GET",
    url: `/api/v1/railway/admin/${id}`,
  });
};

export const downloadConcession = () => {
  return axiosJWT({
    method: "Get",
    url: `/api/v1/railway/download/`,
  });
};

export const getMyApplication = (page, limit) => {
  return axiosJWT({
    method: "GET",
    url: `/api/v1/railway/my?page=${page}&limit=${limit}`,
  });
};

export const getAllApplication = (search, status, page, limit) => {
  return axiosJWT({
    method: "GET",
    url: `/api/v1/railway/admin/applications/all?searchField=${search}&status=${status}&page=${page}&limit=${limit}`,
  });
};

export const updateApplication = async (form) => {
  return axiosJWT({
    method: "PUT",
    url: `/api/v1/railway/`,
    data: form,
  });
};

export const deleteApplication = async () => {
  return await axiosJWT({
    method: "DELETE",
    url: `/api/v1/railway/`,
  });
};

export const getPendingApplication = async () => {
  return await axiosJWT({
    method: "GET",
    url: `/api/v1/railway/pending`,
  });
};

export const createNotification = async (data) => {
  return await axiosJWT({
    method: "POST",
    url: `/api/v1/notification/createNotification?feature=${"ExpiredConcession"}`,
    data : data
  });
};

export const createNotificationAccepted = async (data) => {
  return await axiosJWT({
    method: "POST",
    url: `/api/v1/notification/createNotification?feature=${"AcceptedConcession"}`,
    data : data
  });
};
