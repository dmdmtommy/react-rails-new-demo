import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Student } from '../types/student';
import { api } from '../services/api';

export default function StudentShow() {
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

  const handleBack = () => {
    navigate('/');
  };

  if (!student) {
    return <div className="m-5">Loading...</div>;
  }

  return (
    <section className="m-5">
      <h1 className="h1 text-center m-5">Student Details</h1>
      <div className="card m-5">
        <div className="card-header">
          <h3>{student.name}</h3>
        </div>
        <div className="card-body">
          <p className="card-text">
            <strong>Email:</strong> {student.email}
          </p>
          <p className="card-text">
            <strong>Roll Number:</strong> {student.rollnumber}
          </p>
          <button className="btn btn-primary" onClick={handleBack}>
            Back to List
          </button>
        </div>
      </div>
    </section>
  );
}
