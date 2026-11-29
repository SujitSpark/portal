import axiosJWT from "./axiosJWT";

export const getAllNotes = (search, branch, semester, page) => {
  return axiosJWT({
    method: "GET",
    url: `/api/v1/notes?subject=${search}&branch=${branch}&semester=${semester}&page=${page}`,
  });
};

export const uploadNotes = async (data) => {
  return await axiosJWT({
    method: "POST",
    url: `/api/v1/notes/`,
    data: {
      semester: data.semester,
      subject: data.subject,
      branch: data.branch,
      link: data.driveLink,
      title: data.title,
    },
  });
};

export const myNotes = async (page) => {
  return await axiosJWT({
    method: "GET",
    url: `/api/v1/notes/my-uploads?page=${page}`,
  });
};

export const notesDelete = async (id) => {
  return await axiosJWT({
    method: "DELETE",
    url: `/api/v1/notes/${id}`,
  });
};
