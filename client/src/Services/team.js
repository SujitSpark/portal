import axiosJWT from "./axiosJWT";
const axios = require("axios").default;

export const getTeam = (slug, year, page, limit) => {
  return axios({
    method: "GET",
    url: `/api/v1/teams/${slug}?year=${year}&limit=${limit}&page=${page}`,
  });
};

export const updateTeam = (form, slug) => {
  return axiosJWT({
    method: "PUT",
    url: `/api/v1/teams/${slug}`,
    data: form,
  });
};

export const getAllTeam = (searchData, page, limit) => {
  return axios({
    method: "GET",
    url: `/api/v1/teams?searchField=${searchData}&page=${page}&limit=${limit}`,
  });
};

export const addTeamMember = (data, slug) => {
  return axiosJWT({
    method: "POST",
    url: `/api/v1/teams/teamMember/${slug}`,
    data: data,
  });
};

export const deleteTeamMember = (id, year, position, slug) => {
  return axiosJWT({
    method: "DELETE",
    url: `/api/v1/teams/teamMember/${slug}`,
    data: { id, year, position },
  });
};

export const updateTeamMember = (data, slug) => {
  return axiosJWT({
    method: "PUT",
    url: `/api/v1/teams/teamMember/${slug}`,
    data: data,
  });
};
