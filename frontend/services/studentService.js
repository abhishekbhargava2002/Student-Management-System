import { apiClient } from './apiClient';

export const registerStudent = (payload) =>
    apiClient('/student/registration', { method: 'POST', body: payload });


export const loginStudent = (payload) =>
    apiClient('/student/login', { method: 'POST', body: payload });


export const getStudentProfile = (payload) =>
    apiClient('/student/profile', { method: 'GET', headers: { Authorization: `Bearer ${payload.token}` } });