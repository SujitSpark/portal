import axiosJWT from "./axiosJWT";

export const updateStudent = async (form) => {
    return await axiosJWT({
      method: "PUT",
      url: `/api/v1/student/`,
      data: form
    });
  };

  export const getStudent = async (slug) => {
    return await axiosJWT({
      method: "GET",
      url: `/api/v1/student/${slug}`
    });
  };
