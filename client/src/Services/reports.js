import axiosJWT from "./axiosJWT";

export const getReports = (data, sort, page) => {
  return axiosJWT({
    method: "GET",
    url: `/api/v1/report?name=${data.name}&teamName=${data.teamName}&startDates=${data.startDate}&endDate=${data.endDate}&sort=${sort}&page=${page}`,
  });
};

export const approveReport = (id) => {
  return axiosJWT({
    method: "PUT",
    url: `/api/v1/report/approve/${id}`,
  });
};

export const rejectReport = (id, details) => {
  return axiosJWT({
    method: "PUT",
    url: `/api/v1/report/reject/${id}`,
    data: details,
  });
};