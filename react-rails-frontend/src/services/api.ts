import axios from 'axios';
import type { Student, StudentFormData } from '../types/student';

const API_URL = 'http://localhost:5000/api/v1';

export const api = {
  getStudents: async (): Promise<Student[]> => {
    console.log(`Sending GET request to ${API_URL}/students`);
    try {
      const response = await axios.get(`${API_URL}/students`);
      console.log('API response:', response);
      return response.data;
    } catch (error) {
      console.error('API error details:', error);
      throw error;
    }
  },

  getStudent: async (id: number): Promise<Student> => {
    const response = await axios.get(`${API_URL}/students/${id}`);
    return response.data;
  },

  createStudent: async (student: StudentFormData) => {
    const response = await axios.post(`${API_URL}/students`, { student });
    return response.data;
  },

  updateStudent: async (id: number, student: StudentFormData) => {
    const response = await axios.put(`${API_URL}/students/${id}`, { student });
    return response.data;
  },

  deleteStudent: async (id: number) => {
    const response = await axios.delete(`${API_URL}/students/${id}`);
    return response.data;
  }
};
