// app/[locale]/verify/page.tsx
'use client';

import { useEffect, useState } from 'react';

const VerifyPage = () => {
  const [status, setStatus] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get('token');

    if (!token) {
      setStatus('No token provided.');
      setLoading(false);
      return;
    }

    const verifyEmail = async () => {
      try {
        const response = await fetch(`/api/verify?token=${token}`);
        const data = await response.json();

        if (response.ok) {
          setStatus('Your email has been verified!');
        } else {
          setStatus(data.error || 'Something went wrong.');
        }
      } catch (error) {
        setStatus('Error occurred while verifying your email.');
      } finally {
        setLoading(false);
      }
    };

    verifyEmail();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-lg w-full bg-gray-800 p-8 rounded-lg shadow-lg text-center">
        {loading ? (
          <p className="text-lg font-semibold text-gray-400">Verifying your email...</p>
        ) : (
          <p className="text-2xl font-bold text-green-400">{status}</p>
        )}
        {/* You can add a retry button or other actions here if needed */}
      </div>
    </div>
    // <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-4">
    //   <div className="text-center max-w-lg">
    //     {loading ? (
    //       <div className="text-lg font-bold text-indigo-500">
    //         Verifying your email...
    //       </div>
    //     ) : (
    //       <div className={`text-lg font-bold ${status?.includes('verified') ? 'text-green-500' : 'text-red-500'}`}>
    //         {status}
    //       </div>
    //     )}
    //   </div>
    // </div>
  );
};

export default VerifyPage;
