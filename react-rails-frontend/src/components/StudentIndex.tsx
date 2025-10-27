import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { Student } from '../types/student';
import { api } from '../services/api';

export default function StudentIndex() {
  const [students, setStudents] = useState<Student[]>([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        console.log('Fetching students from API...');
        const data = await api.getStudents();
        console.log('Received students data:', data);
        setStudents(data);
      } catch (error) {
        console.error('Error fetching students:', error);
      }
    };

    fetchStudents();
  }, []);

  const handleDelete = async (id: number) => {
    if (window.confirm('Are you sure you want to delete this student?')) {
      try {
        await api.deleteStudent(id);
        setStudents(students.filter((student) => student.id !== id));
      } catch (error) {
        console.error('Error deleting student:', error);
      }
    }
  };

  const handleShow = (id: number) => {
    navigate(`/students/${id}/show`);
  };

  const handleCreate = () => {
    navigate('/students/create');
  };

  const handleEdit = (id: number) => {
    navigate(`/students/${id}/edit`);
  };

  return (
    <section className="m-5">
      <h1 className="h1 text-center m-5">Student Info</h1>
      <table className="table table-striped m-5">
        <thead>
          <tr>
            <th scope="col">ID</th>
            <th scope="col">Name</th>
            <th scope="col">Email</th>
            <th scope="col">Roll Number</th>
            <th scope="col">Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <th scope="row">{student.id}</th>
              <td className="fw-bold">{student.name}</td>
              <td>{student.email}</td>
              <td>{student.rollnumber}</td>
              <td>
                <button
                  className="btn btn-primary mx-2"
                  onClick={() => handleShow(student.id!)}
                >
                  Show
                </button>
                <button
                  className="btn btn-success mx-2"
                  onClick={() => handleEdit(student.id!)}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger mx-2"
                  onClick={() => handleDelete(student.id!)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <button className="btn btn-dark mx-5" onClick={() => handleCreate()}>
        Create New Student
      </button>
    </section>
  );
}
