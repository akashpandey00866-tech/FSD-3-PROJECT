import { useActionState } from 'react';
import { useNavigate } from 'react-router-dom';
import { createStudent } from '../services/student.service';
import StudentForm from '../components/StudentForm';

const initialState = { 
  errors: {}, 
  message: '', 
  success: false 
};

const addStudentAction = async (prevState, formData) => {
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
    const result = await createStudent(data);
    return { errors: {}, message: 'Student created successfully', success: true, data: result };
  } catch (error) {
    return { errors: { form: error.message }, message: 'Failed to create student', success: false };
  }
};

const AddStudent = () => {
  const navigate = useNavigate();
  const [state, formAction] = useActionState(addStudentAction, initialState);

  // Handle successful submission - redirect after state update
  if (state.success && state.data) {
    // Use setTimeout to allow state to settle before navigation
    setTimeout(() => navigate('/students'), 0);
    return null; // Prevent double render during redirect
  }

  return (
    <section className="p-6">
      <h2 className="text-2xl font-bold mb-4">Add New Student</h2>
      <StudentForm 
        initialData={{ name: '', email: '', rollNumber: '', branch: 'CSE' }} 
        action={formAction}
      />
    </section>
  );
};

export default AddStudent;