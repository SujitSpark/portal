import axiosJWT from "./axiosJWT";

export const getDashboard = () => {
  return axiosJWT({
    method: "GET",
    url: `/api/v1/dashboard/`,
  });
};
