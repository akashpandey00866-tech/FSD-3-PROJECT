import { Suspense, use } from 'react';
import { useNavigate } from 'react-router-dom';
import { Loader2, Users, GitBranch, Database, ArrowRight } from 'lucide-react';
import { getStudents } from '../services/student.service';

// Fetch students promise - created outside component to avoid stale promises
const studentsPromise = getStudents();

const DashboardSkeleton = () => (
  <div className="space-y-6">
    <div className="h-8 bg-gray-200 rounded w-1/4 animate-pulse"></div>
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[1, 2, 3].map(i => (
        <div key={i} className="bg-white p-6 rounded shadow animate-pulse">
          <div className="h-4 bg-gray-200 rounded w-1/3 mb-2"></div>
          <div className="h-12 bg-gray-200 rounded w-1/2"></div>
        </div>
      ))}
    </div>
  </div>
);

const DashboardContent = ({ students }) => {
  const navigate = useNavigate();
  
  const totalStudents = students.length;
  const branches = [...new Set(students.map(s => s.branch))];
  const totalBranches = branches.length;

  return (
    <section className="p-6 space-y-6">
      <h2 className="text-2xl font-bold">Student Dashboard</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded shadow flex items-center gap-4">
          <div className="bg-blue-100 p-3 rounded-full">
            <Users size={24} className="text-blue-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Total Students</p>
            <p className="text-3xl font-bold">{totalStudents}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded shadow flex items-center gap-4">
          <div className="bg-green-100 p-3 rounded-full">
            <GitBranch size={24} className="text-green-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Branches</p>
            <p className="text-3xl font-bold">{totalBranches}</p>
          </div>
        </div>
        
        <div className="bg-white p-6 rounded shadow flex items-center gap-4">
          <div className="bg-purple-100 p-3 rounded-full">
            <Database size={24} className="text-purple-600" />
          </div>
          <div>
            <p className="text-sm text-gray-500">Database Connected</p>
            <p className="text-3xl font-bold text-green-600">Yes</p>
          </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded shadow">
        <button 
          onClick={() => navigate('/students/add')}
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          <ArrowRight size={18} /> Manage Students
        </button>
      </div>
    </section>
  );
};

const Dashboard = () => {
  const students = use(studentsPromise);

  return (
    <Suspense fallback={<DashboardSkeleton />}>
      <DashboardContent students={students} />
    </Suspense>
  );
};

export default Dashboard;