import axiosJWT from "./axiosJWT";

export const getExplore = () => {
  return axiosJWT({
    method: "GET",
    url: `/api/v1/explore/`,
  });
};

export const searchExplore = (searchField) => {
  return axiosJWT({
    method: "GET",
    url: `/api/v1/explore/search?searchField=${searchField}`,
  });
};
