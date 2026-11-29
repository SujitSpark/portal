import axiosJWT from "./axiosJWT";
const axios = require("axios").default;

export const createForm= async (form) => {
    return axiosJWT({
      method: "POST",
      url: `/api/v1/forms/`,
      data: form,
    });
  }; 

  export const getForms = () => {
    return axiosJWT({
      method: "GET",
      url: `/api/v1/forms/my`,
    });
  };

  export const getForm=(id)=>{
    return axiosJWT({
      method:"GET",
      url:`/api/v1/forms/my/${id}`,
    });
  };

  export const deleteForm=(id)=>{
    return axiosJWT({
      method:"DELETE",
      url:`/api/v1/forms/${id}`
    })
  }

  export const updateForm=(form,id)=>{
    return axiosJWT({
      method:"PUT",
      url:`/api/v1/forms/${id}`,
      data:form,
    })
  }

  export const handleFillForm=(form,id)=>{
    return axiosJWT({
      method:"POST",
      url:`/api/v1/forms/user/${id}`,
      data:form,
    })
  };

  export const getResponses=(id)=>{
    return axiosJWT({
      method:"GET",
      url:`/api/v1/forms/responses/${id}`,
    })
  }
  export const getResponse=(id)=>{
    return axiosJWT({
      method:"GET",
      url:`/api/v1/forms/userResponse/${id}`,
    })
  }
  export const deleteResponse=(id)=>{
    return axiosJWT({
      method:"DELETE",
      url:`/api/v1/forms/response/${id}`
    })
  }

  export const deleteResponses=(id)=>{
    return axiosJWT({
      method:"DELETE",
      url:`/api/v1/forms/delete/all/${id}`
    })
  }