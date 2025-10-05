import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const getStudents = () => axios.get(`${API_BASE}/students`);
export const createStudent = (data) => axios.post(`${API_BASE}/students`, data);
export const updateStudent = (id, data) => axios.put(`${API_BASE}/students/${id}`, data);
export const deleteStudent = (id) => axios.delete(`${API_BASE}/students/${id}`);
