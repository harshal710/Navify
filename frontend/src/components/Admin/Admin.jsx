import { useEffect, useState } from 'react';
import { CheckCircle, XCircle, Loader2 } from 'lucide-react';

const Admin = () => {
  const [malls, setMalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchMalls = async () => {
      try {
        const response = await fetch('http://localhost:8082/malls/getAllMalls');
        const data = await response.json();
        setMalls(data.data);
        setLoading(false);
      } catch (err) {
        setError('Failed to fetch malls');
        console.log(err);
        setLoading(false);
      }
    };

    fetchMalls();
  }, []);

  const handleApprove = async (email) => {
    try {
      const response = await fetch(`http://localhost:8082/admin/approveMall/${email}`, {
        method: 'POST',
      });
      const data = await response.json();
      console.log('data::', data);
  
      if (data.data) {
        setMalls((prevMalls) =>
          prevMalls.map((mall) =>
            mall.email === email ? { ...mall, isApproved: data.data.isApproved } : mall
          )
        );
  
        // Refresh the page immediately after approval
        setTimeout(() => {
          window.location.reload();
        }, 2000); // 2-second delay for a better user experience
      }
    } catch (err) {
      console.error('Error approving mall:', err);
    }
  };
  
  

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <Loader2 className="h-6 w-6 animate-spin text-blue-600" />
        <span className="text-lg font-medium">Loading malls...</span>
      </div>
    );
  }

  if (error) {
    return <div className="p-4 bg-red-100 text-red-600">{error}</div>;
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="text-2xl font-bold mb-4">Admin Dashboard - Malls</h1>
      <div className="overflow-hidden rounded-lg bg-white shadow">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Mall Name</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Owner</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Address</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Email</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500">Status</th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 bg-white">
            {malls.map((mall) => (
              <tr key={mall.email} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm font-medium text-gray-900">{mall.mallName}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{mall.mallOwner}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{mall.mallAddress}</td>
                <td className="px-6 py-4 text-sm text-gray-500">{mall.email}</td>
                <td className="px-6 py-4 text-sm">
                  {mall.isApproved ? (
                    <span className="text-green-600 flex items-center gap-1">
                      <CheckCircle className="h-4 w-4" /> Approved
                    </span>
                  ) : (
                    <span className="text-red-600 flex items-center gap-1">
                      <XCircle className="h-4 w-4" /> Pending
                    </span>
                  )}
                </td>
                <td className="px-6 py-4 text-right text-sm">
                  {!mall.isApproved && (
                    <button
                      onClick={() => handleApprove(mall.email)}
                      className="rounded bg-blue-600 px-4 py-2 text-white hover:bg-blue-700"
                    >
                      Approve
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Admin;
