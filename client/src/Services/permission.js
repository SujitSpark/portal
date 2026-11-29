import axiosJWT from "./axiosJWT";

export const getRequests = async () => {
    return await axiosJWT({
        method: "GET",
        url: '/api/v1/permissions/all'
    })
}
export const createPermission = async (form) => {
    return await axiosJWT({
        method: "POST",
        url: '/api/v1/permissions/request',
        data: form,
    })
}

export const updatePermission = async (form, slug) => {
    return await axiosJWT({
        method: "PUT",
        url: `/api/v1/permissions/${slug}/update`,
        data: form,
    })
}

export const getResources = async() => {
    return await axiosJWT({
        method: "GET",
        url: '/api/v1/permissions/resources'
    })
}

export const getRequestById = async (id) => {
    return await axiosJWT({
        method: "GET",
        url: `/api/v1/permissions/${id}`
    })
}

export const getApprovedRequests = async () => {
    return await axiosJWT({
        method: "GET",
        url: '/api/v1/permissions/my/approved'
    })
}

export const getRejectedRequests = async () => {
    return await axiosJWT({
        method: "GET",
        url: '/api/v1/permissions/my/rejected'
    })
}

export const getFacultyRejectedRequests = async () => {
    return await axiosJWT({
        method: "GET",
        url: '/api/v1/permissions/faculty/rejected'
    })
}

export const getFacultyApprovedRequests = async () => {
    return await axiosJWT({
        method: "GET",
        url: '/api/v1/permissions/faculty/approved'
    })
}

export const approveRequest = async (id, remark) => {
    return await axiosJWT({
        method: "PATCH",
        url: `/api/v1/permissions/${id}/approve`,
        data: { remark }
    })
}

export const rejectRequest = async (id, remark) => {
    return await axiosJWT({
        method: "PATCH",
        url: `/api/v1/permissions/${id}/reject`,
        data: { remark }
    })
}

export const getCalendarPermissions = async (month, year) => {
    return await axiosJWT({
        method: "GET",
        url: `/api/v1/permissions/calendar?month=${month}&year=${year}`
    })
}