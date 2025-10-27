import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import StudentForm from './StudentForm';
import type { Student, StudentFormData } from '../types/student';
import { api } from '../services/api';

export default function StudentEdit() {
  const [student, setStudent] = useState<Student | null>(null);
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudent = async () => {
      if (!id) return;
      
      try {
        const data = await api.getStudent(parseInt(id));
        setStudent(data);
      } catch (error) {
        console.error('Error fetching student:', error);
      }
    };

    fetchStudent();
  }, [id]);

  const handleSubmit = async (formData: StudentFormData) => {
    if (!id) return;
    
    try {
      await api.updateStudent(parseInt(id), formData);
      navigate('/');
    } catch (error) {
      console.error('Error updating student:', error);
    }
  };

  if (!student) {
    return <div className="m-5">Loading...</div>;
  }

  return (
    <div>
      <h1 className="h1 text-center m-5">Edit Student</h1>
      <StudentForm student={student} handleSubmit={handleSubmit} />
    </div>
  );
}
