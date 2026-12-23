import { useFormStatus } from 'react-dom';

const SubmitButton = ({ label = 'Save', className = '' }) => {
  const { pending } = useFormStatus();
  
  return (
    <button 
      type="submit" 
      disabled={pending} 
      className={`px-4 py-2 rounded bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed ${className}`}
    >
      {pending ? 'Saving...' : label}
    </button>
  );
};

export default SubmitButton;