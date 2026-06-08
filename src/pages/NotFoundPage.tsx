import React from 'react';
import { useHistory } from 'react-router-dom';
import Footer from '../components/Footer';

const NotFoundPage: React.FC = () => {
  const history = useHistory();

  return (
    <div className="page-enter min-h-screen flex flex-col bg-zinc-950 text-zinc-100">
      <main className="flex-1 flex flex-col justify-center items-center">
        <h1 className="text-4xl font-bold mb-4 text-purple-400">404</h1>
        <p className="text-xl mb-8 text-zinc-300">Page Not Found</p>
        <button
          onClick={() => history.push('/')}
          className="py-2 px-6 bg-purple-600 hover:bg-purple-700 transition-colors text-white border-none rounded-md cursor-pointer text-sm font-medium"
        >
          Return Home
        </button>
      </main>
      <Footer />
    </div>
  );
};

export default NotFoundPage;
