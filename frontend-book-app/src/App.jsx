
import { Toaster } from 'react-hot-toast';
import './App.css'
import BookDashboard from './components/BookDashboard';

function App() {


  return (
    <>
      <div className="min-h-screen bg-white text-gray-900 ">
        <div className="container mx-auto px-4 lg:px-12 py-8">
          <div className="mb-8">
            <h1 className="mb-2 text-2xl font-medium leading-relaxed text-gray-900">
              Book Management Dashboard
            </h1>
            <p className="text-base font-normal leading-relaxed text-gray-500">
              Manage your book collection with ease
            </p>
          </div>
          <BookDashboard />
        </div>
        <Toaster position='top-right' />
      </div>
    </>
  );
}

export default App
