const axios = require("axios").default;

export const getDeveloper = (year) => {
  return axios({
    method: "GET",
    url: `/api/v1/developer/getDeveloper/?year=${year}`,
  });
};

export const getCoreMembers = (year,page,limit) => {
  return axios({
    method: "GET",
    url: `/api/v1/developer/getCoreMembers/?year=${year}&page=${page}&limit=${limit}`,
  });
};
