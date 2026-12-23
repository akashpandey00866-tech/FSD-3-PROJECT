import { useActionState } from 'react';
import SubmitButton from './SubmitButton';

const initialState = { 
  errors: {}, 
  message: '', 
  success: false 
};

const StudentForm = ({ initialData = {}, action }) => {
  const [state, formAction] = useActionState(action, initialState);
  const { errors, message, success } = state;

  const handleChange = (formData, fieldName, value) => {
    formData.set(fieldName, value);
  };

  return (
    <form action={formAction} className="space-y-4 max-w-lg bg-white p-6 shadow rounded">
      {message && (
        <div className={`p-3 rounded text-sm ${success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
          {message}
        </div>
      )}

      <div>
        <label htmlFor="name" className="block text-sm font-medium">Name</label>
        <input 
          required 
          type="text" 
          id="name" 
          name="name" 
          defaultValue={initialData.name || ''} 
          className="w-full border p-2 rounded mt-1" 
        />
        {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block text-sm font-medium">Email</label>
        <input 
          required 
          type="email" 
          id="email" 
          name="email" 
          defaultValue={initialData.email || ''} 
          className="w-full border p-2 rounded mt-1" 
        />
        {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
      </div>

      <div>
        <label htmlFor="rollNumber" className="block text-sm font-medium">Roll Number</label>
        <input 
          required 
          type="text" 
          id="rollNumber" 
          name="rollNumber" 
          defaultValue={initialData.rollNumber || ''} 
          className="w-full border p-2 rounded mt-1" 
        />
        {errors.rollNumber && <p className="text-red-500 text-sm mt-1">{errors.rollNumber}</p>}
      </div>

      <div>
        <label htmlFor="branch" className="block text-sm font-medium">Branch</label>
        <select 
          id="branch" 
          name="branch" 
          defaultValue={initialData.branch || 'CSE'} 
          className="w-full border p-2 rounded mt-1"
        >
          <option value="CSE">CSE</option>
          <option value="IT">IT</option>
          <option value="ECE">ECE</option>
          <option value="ME">ME</option>
        </select>
        {errors.branch && <p className="text-red-500 text-sm mt-1">{errors.branch}</p>}
      </div>

      <SubmitButton label={initialData._id ? 'Update Student' : 'Save Student'} />
    </form>
  );
};

export default StudentForm;