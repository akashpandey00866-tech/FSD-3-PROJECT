import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { ErrorBoundary } from 'react-error-boundary';
import { Suspense, lazy } from 'react';
import AppLayout from './layouts/AppLayout';

const Dashboard = lazy(() => import('./pages/Dashboard'));
const Students = lazy(() => import('./pages/Students'));
const AddStudent = lazy(() => import('./pages/AddStudent'));
const EditStudent = lazy(() => import('./pages/EditStudent'));

const PageLoader = () => (
  <div className="p-6 text-center text-gray-500">
    Loading...
  </div>
);

const PageError = ({ error, resetErrorBoundary }) => (
  <div className="p-6 text-center">
    <h2 className="text-xl font-bold text-red-600 mb-2">Something went wrong</h2>
    <p className="text-gray-600 mb-4">{error?.message || 'An unexpected error occurred'}</p>
    <button 
      onClick={resetErrorBoundary} 
      className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
    >
      Try again
    </button>
  </div>
);

function App() {
  return (
    <BrowserRouter>
      <ErrorBoundary FallbackComponent={PageError} onReset={() => window.location.reload()}>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route path="/" element={<AppLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="students" element={<Students />} />
              <Route path="students/add" element={<AddStudent />} />
              <Route path="students/edit/:id" element={<EditStudent />} />
            </Route>
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
}

export default App;