import client from './client'

export const getProfile = (userId) =>
  client.get(`/profile/${userId}`).then((res) => res.data)

export const updateProfile = (userId, payload) =>
  client.put(`/profile/${userId}`, payload).then((res) => res.data)
