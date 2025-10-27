import { useNavigate } from 'react-router-dom';
import StudentForm from './StudentForm';
import type { StudentFormData } from '../types/student';
import { api } from '../services/api';

export default function StudentCreate() {
  const navigate = useNavigate();

  const handleSubmit = async (formData: StudentFormData) => {
    try {
      await api.createStudent(formData);
      navigate('/');
    } catch (error) {
      console.error('Error creating student:', error);
    }
  };

  return (
    <div>
      <h1 className="h1 text-center m-5">Create Student</h1>
      <StudentForm student={{}} handleSubmit={handleSubmit} />
    </div>
  );
}
