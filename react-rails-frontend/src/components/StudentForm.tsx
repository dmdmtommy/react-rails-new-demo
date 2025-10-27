import { useState, useEffect } from 'react';
import type { Student, StudentFormData } from '../types/student';

interface StudentFormProps {
  student: Partial<Student>;
  handleSubmit: (formData: StudentFormData) => void;
}

export default function StudentForm({ student, handleSubmit }: StudentFormProps) {
  const [formData, setFormData] = useState<StudentFormData>({
    name: student.name || '',
    email: student.email || '',
    rollnumber: student.rollnumber || '',
  });

  useEffect(() => {
    setFormData({
      name: student.name || '',
      email: student.email || '',
      rollnumber: student.rollnumber || '',
    });
  }, [student]);

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
  };

  const formSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    handleSubmit(formData);
  };

  return (
    <section className="m-5">
      <h3 className="m-5">Student Form</h3>
      <form onSubmit={formSubmit} className="m-5" style={{ maxWidth: '500px', margin: '0 auto' }}>
        <div className="form-group my-2">
          <label>Name:</label>
          <input
            type="text"
            name="name"
            className="form-control" style={{ width: '400px', textAlign: 'center' }}
            placeholder="Enter name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group my-2">
          <label>Email:</label>
          <input
            type="text"
            name="email"
            className="form-control" style={{ width: '400px', textAlign: 'center' }}
            placeholder="Enter email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-group my-2">
          <label>Roll Number:</label>
          <input
            type="text"
            name="rollnumber"
            className="form-control" style={{ width: '400px', textAlign: 'center' }}
            placeholder="Enter Roll Number"
            value={formData.rollnumber}
            onChange={handleChange}
          />
        </div>
        <button type="submit" className="btn btn-primary my-2">
          Submit
        </button>
      </form>
    </section>
  );
}
