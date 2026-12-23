import { useActionState, useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { getStudentById, updateStudent } from '../services/student.service';
import StudentForm from '../components/StudentForm';

const initialState = { 
  errors: {}, 
  message: '', 
  success: false 
};

const EditStudent = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // Fetch student data for initial form values
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [fetchError, setFetchError] = useState(null);

  useEffect(() => {
    const fetchStudent = async () => {
      try {
        const student = await getStudentById(id);
        setStudentData(student);
      } catch (error) {
        setFetchError(error.message);
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchStudent();
    }
  }, [id]);

  const editStudentAction = async (prevState, formData) => {
    const data = {
      name: formData.get('name'),
      email: formData.get('email'),
      rollNumber: formData.get('rollNumber'),
      branch: formData.get('branch'),
    };

    const errors = {};
    if (!data.name) errors.name = 'Name is required';
    if (!data.email) errors.email = 'Email is required';
    if (!data.rollNumber) errors.rollNumber = 'Roll Number is required';
    if (!data.branch) errors.branch = 'Branch is required';

    if (Object.keys(errors).length > 0) {
      return { errors, message: 'Please fix the errors', success: false };
    }

    try {
      const result = await updateStudent(id, data);
      return { errors: {}, message: 'Student updated successfully', success: true, data: result };
    } catch (error) {
      return { errors: { form: error.message }, message: 'Failed to update student', success: false };
    }
  };

  const [state, formAction] = useActionState(editStudentAction, initialState);

  // Handle successful submission
  if (state.success && state.data) {
    setTimeout(() => navigate('/students'), 0);
    return null;
  }

  if (loading) {
    return <section className="p-6"><p>Loading student...</p></section>;
  }

  if (fetchError || !studentData) {
    return <section className="p-6"><p>Student not found</p></section>;
  }

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold mb-4">Edit Student</h2>
      <StudentForm 
        initialData={studentData} 
        action={formAction}
      />
    </section>
  );
};

export default EditStudent;