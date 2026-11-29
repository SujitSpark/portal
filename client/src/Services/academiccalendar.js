import axiosJWT from "./axiosJWT";

export const getMonth = (month) => {
    return axiosJWT({
        method: "GET",
        url: `/api/v1/academiccalendar/getMonth?month=${month}`
    });
};

export const getSingleData = (month) => {
    return axiosJWT({
        method: "GET",
        url: `/api/v1/academiccalendar/getOne`
    });
};