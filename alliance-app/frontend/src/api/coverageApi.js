import client from './client'

export const getCoverageOverview = (userId) =>
  client.get(`/coverage/overview/${userId}`).then((res) => res.data)

export const getPolicies = (userId) =>
  client.get(`/coverage/policies/${userId}`).then((res) => res.data)

export const getPolicyDetail = (policyId) =>
  client.get(`/coverage/policies/detail/${policyId}`).then((res) => res.data)
