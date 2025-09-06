// import { useState, useEffect } from 'react'; // Added useEffect
// import { Trash2, Check, Clock, AlertTriangle } from 'lucide-react';
// import { getSystemLogs,type SystemLogResponse,type GetLogsRequest } from '../services/systemLogService'; // Import service
//
// const DeleteRequest = () => {
//     // Sample delete requests data
//     const [deleteRequests, setDeleteRequests] = useState([
//         {
//             id: 1,
//             purpose: "Department restructuring - closing obsolete division",
//             departmentName: "Legacy Systems",
//             requestedBy: "John Smith",
//             requestDate: "2024-06-28",
//             status: "pending"
//         },
//         {
//             id: 2,
//             purpose: "Budget cuts - eliminating underperforming unit",
//             departmentName: "Marketing Research",
//             requestedBy: "Sarah Johnson",
//             requestDate: "2024-06-29",
//             status: "pending"
//         },
//         {
//             id: 3,
//             purpose: "Merger consolidation - duplicate department removal",
//             departmentName: "Human Resources Beta",
//             requestedBy: "Mike Wilson",
//             requestDate: "2024-06-30",
//             status: "pending"
//         },
//         {
//             id: 4,
//             purpose: "Compliance requirement - shutting down non-compliant operations",
//             departmentName: "Data Analytics",
//             requestedBy: "Emily Davis",
//             requestDate: "2024-07-01",
//             status: "pending"
//         }
//     ]);
//
//     const [processingId, setProcessingId] = useState(null);
//
//     // Fetch system logs when component mounts
//     useEffect(() => {
//         const fetchLogs = async () => {
//             try {
//                 const params: GetLogsRequest = {
//                     operation: 'DELETE', // Fetch logs related to delete operations
//                     page: 1,
//                     limit: 10,
//                 };
//                 const response: SystemLogResponse = await getSystemLogs(params);
//                 console.log('System Logs:', response);
//             } catch (error) {
//                 console.error('Failed to fetch system logs:', error);
//             }
//         };
//         fetchLogs();
//     }, []);
//
//     const handleAcceptRequest = async (requestId, departmentName) => {
//         setProcessingId(requestId);
//
//         // Simulate API call delay
//         setTimeout(() => {
//             // Update the request status
//             setDeleteRequests(prev => prev.map(request =>
//                 request.id === requestId
//                     ? { ...request, status: 'accepted' }
//                     : request
//             ));
//
//             setProcessingId(null);
//
//             // Show success message
//             alert(`Delete request accepted! All data for "${departmentName}" department has been scheduled for deletion.`);
//         }, 1500);
//     };
//
//     const pendingRequests = deleteRequests.filter(request => request.status === 'pending');
//     const acceptedRequests = deleteRequests.filter(request => request.status === 'accepted');
//
//     return (
//         <div className="min-h-screen bg-gray-50 p-6">
//             <div className="max-w-7xl mx-auto">
//                 {/* Header */}
//                 <div className="mb-8">
//                     <h1 className="text-3xl font-bold text-gray-900 mb-2">
//                         Delete Requests
//                     </h1>
//                     <p className="text-gray-600">
//                         Review and approve department deletion requests from authorized personnel
//                     </p>
//                 </div>
//
//                 {/* Stats Cards */}
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
//                     <div className="bg-white rounded-lg shadow-sm border p-6">
//                         <div className="flex items-center">
//                             <div className="flex-shrink-0">
//                                 <Clock className="h-8 w-8 text-yellow-500" />
//                             </div>
//                             <div className="ml-4">
//                                 <p className="text-sm font-medium text-gray-500">Pending Requests</p>
//                                 <p className="text-2xl font-bold text-gray-900">{pendingRequests.length}</p>
//                             </div>
//                         </div>
//                     </div>
//
//                     <div className="bg-white rounded-lg shadow-sm border p-6">
//                         <div className="flex items-center">
//                             <div className="flex-shrink-0">
//                                 <Check className="h-8 w-8 text-green-500" />
//                             </div>
//                             <div className="ml-4">
//                                 <p className="text-sm font-medium text-gray-500">Accepted Today</p>
//                                 <p className="text-2xl font-bold text-gray-900">{acceptedRequests.length}</p>
//                             </div>
//                         </div>
//                     </div>
//
//                     <div className="bg-white rounded-lg shadow-sm border p-6">
//                         <div className="flex items-center">
//                             <div className="flex-shrink-0">
//                                 <AlertTriangle className="h-8 w-8 text-red-500" />
//                             </div>
//                             <div className="ml-4">
//                                 <p className="text-sm font-medium text-gray-500">Critical Actions</p>
//                                 <p className="text-2xl font-bold text-gray-900">{pendingRequests.length}</p>
//                             </div>
//                         </div>
//                     </div>
//                 </div>
//
//                 {/* Pending Requests Table */}
//                 <div className="bg-white rounded-lg shadow-sm border overflow-hidden mb-8">
//                     <div className="px-6 py-4 border-b border-gray-200">
//                         <h2 className="text-xl font-semibold text-gray-900 flex items-center">
//                             <Clock className="h-5 w-5 text-yellow-500 mr-2" />
//                             Pending Delete Requests
//                         </h2>
//                     </div>
//
//                     {pendingRequests.length === 0 ? (
//                         <div className="p-8 text-center text-gray-500">
//                             <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
//                             <p className="text-lg">No pending delete requests</p>
//                             <p className="text-sm">All requests have been processed</p>
//                         </div>
//                     ) : (
//                         <div className="overflow-x-auto">
//                             <table className="min-w-full divide-y divide-gray-200">
//                                 <thead className="bg-gray-50">
//                                 <tr>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Purpose
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Department Name
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Requested By
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Request Date
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Action
//                                     </th>
//                                 </tr>
//                                 </thead>
//                                 <tbody className="bg-white divide-y divide-gray-200">
//                                 {pendingRequests.map((request) => (
//                                     <tr key={request.id} className="hover:bg-gray-50">
//                                         <td className="px-6 py-4 text-sm text-gray-900">
//                                             <div className="max-w-xs">
//                                                 {request.purpose}
//                                             </div>
//                                         </td>
//                                         <td className="px-6 py-4 text-sm font-medium text-gray-900">
//                                             <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
//                                                 {request.departmentName}
//                                             </span>
//                                         </td>
//                                         <td className="px-6 py-4 text-sm text-gray-900">
//                                             {request.requestedBy}
//                                         </td>
//                                         <td className="px-6 py-4 text-sm text-gray-500">
//                                             {new Date(request.requestDate).toLocaleDateString()}
//                                         </td>
//                                         <td className="px-6 py-4 text-sm text-gray-900">
//                                             <button
//                                                 onClick={() => handleAcceptRequest(request.id, request.departmentName)}
//                                                 disabled={processingId === request.id}
//                                                 className={`inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white transition-colors duration-200 ${
//                                                     processingId === request.id
//                                                         ? 'bg-gray-400 cursor-not-allowed'
//                                                         : 'bg-teal-500 hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500'
//                                                 }`}
//                                             >
//                                                 {processingId === request.id ? (
//                                                     <>
//                                                         <div className="animate-spin -ml-1 mr-2 h-4 w-4 border-2 border-white border-t-transparent rounded-full"></div>
//                                                         Processing...
//                                                     </>
//                                                 ) : (
//                                                     <>
//                                                         <Trash2 className="h-4 w-4 mr-2" />
//                                                         Accept Delete
//                                                     </>
//                                                 )}
//                                             </button>
//                                         </td>
//                                     </tr>
//                                 ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                     )}
//                 </div>
//
//                 {/* Accepted Requests (Recent Activity) */}
//                 {acceptedRequests.length > 0 && (
//                     <div className="bg-white rounded-lg shadow-sm border overflow-hidden">
//                         <div className="px-6 py-4 border-b border-gray-200">
//                             <h2 className="text-xl font-semibold text-gray-900 flex items-center">
//                                 <Check className="h-5 w-5 text-green-500 mr-2" />
//                                 Recently Accepted Requests
//                             </h2>
//                         </div>
//
//                         <div className="overflow-x-auto">
//                             <table className="min-w-full divide-y divide-gray-200">
//                                 <thead className="bg-gray-50">
//                                 <tr>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Purpose
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Department Name
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Requested By
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Request Date
//                                     </th>
//                                     <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
//                                         Status
//                                     </th>
//                                 </tr>
//                                 </thead>
//                                 <tbody className="bg-white divide-y divide-gray-200">
//                                 {acceptedRequests.map((request) => (
//                                     <tr key={request.id} className="bg-green-50">
//                                         <td className="px-6 py-4 text-sm text-gray-900">
//                                             <div className="max-w-xs">
//                                                 {request.purpose}
//                                             </div>
//                                         </td>
//                                         <td className="px-6 py-4 text-sm font-medium text-gray-900">
//                                             <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-800 line-through">
//                                                 {request.departmentName}
//                                             </span>
//                                         </td>
//                                         <td className="px-6 py-4 text-sm text-gray-900">
//                                             {request.requestedBy}
//                                         </td>
//                                         <td className="px-6 py-4 text-sm text-gray-500">
//                                             {new Date(request.requestDate).toLocaleDateString()}
//                                         </td>
//                                         <td className="px-6 py-4 text-sm text-gray-900">
//                                             <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800">
//                                                 <Check className="h-3 w-3 mr-1" />
//                                                 Deleted
//                                             </span>
//                                         </td>
//                                     </tr>
//                                 ))}
//                                 </tbody>
//                             </table>
//                         </div>
//                     </div>
//                 )}
//             </div>
//         </div>
//     );
// };
//
// export default DeleteRequest;
import { useState, useEffect } from 'react';
import { Clock, AlertTriangle } from 'lucide-react';
import { getSystemLogs, type SystemLogResponse, type GetLogsRequest } from '../services/systemLogService';

// Define type for log data
interface Log {
    id: string;
    resource: string;
    operation: string;
    timestamp: string;
    userFullName: string;
    userEmail: string; // Added userEmail
}

const DeleteRequest = () => {
    // State for fetched logs
    const [deleteRequests, setDeleteRequests] = useState<Log[]>([]);

    // Fetch system logs when component mounts
    useEffect(() => {
        const fetchLogs = async () => {
            try {
                const params: GetLogsRequest = {
                    operation: 'DELETE',
                    page: 1,
                    limit: 10,
                };
                const response: SystemLogResponse = await getSystemLogs(params);
                console.log('System Logs:', response);

                // Map fetched logs to Log interface
                const mappedLogs: Log[] = response.data.map(log => ({
                    id: log.id,
                    resource: log.resource,
                    operation: log.operation,
                    timestamp: log.timestamp,
                    userFullName: log.user ? `${log.user.firstName} ${log.user.lastName}` : 'Unknown',
                    userEmail: log.user?.email || 'Unknown', // Added userEmail mapping
                }));
                setDeleteRequests(mappedLogs);
            } catch (error) {
                console.error('Failed to fetch system logs:', error);
            }
        };
        fetchLogs();
    }, []);

    return (
        <div className="min-h-screen bg-gray-50 p-6">
            <div className="max-w-7xl mx-auto">
                {/* Header */}
                <div className="mb-8">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">
                        Delete Logs
                    </h1>
                    <p className="text-gray-600">
                        Review Delete Logs
                    </p>
                </div>

                {/* Stats Cards */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 hidden">
                    <div className="bg-white rounded-lg shadow-sm border p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <Clock className="h-8 w-8 text-yellow-500" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Total Requests</p>
                                <p className="text-2xl font-bold text-gray-900">{deleteRequests.length}</p>
                            </div>
                        </div>
                    </div>

                    <div className="bg-white rounded-lg shadow-sm border p-6 hidden">
                        <div className="flex items-center">
                            <div className="flex-shrink-0">
                                <AlertTriangle className="h-8 w-8 text-red-500" />
                            </div>
                            <div className="ml-4">
                                <p className="text-sm font-medium text-gray-500">Critical Actions</p>
                                <p className="text-2xl font-bold text-gray-900">{deleteRequests.length}</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Delete Requests Table */}
                <div className="bg-white rounded-lg shadow-sm border overflow-hidden mb-8">
                    {/*<div className="px-6 py-4 border-b border-gray-200">*/}
                    {/*    <h2 className="text-xl font-semibold text-gray-900 flex items-center">*/}
                    {/*        <Clock className="h-5 w-5 text-yellow-500 mr-2" />*/}
                    {/*        Delete Requests*/}
                    {/*    </h2>*/}
                    {/*</div>*/}

                    {deleteRequests.length === 0 ? (
                        <div className="p-8 text-center text-gray-500">
                            <Clock className="h-12 w-12 text-gray-300 mx-auto mb-4" />
                            <p className="text-lg">No delete requests</p>
                            <p className="text-sm">No requests have been logged</p>
                        </div>
                    ) : (
                        <div className="overflow-x-auto">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Resource
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Operation
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        Time
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        User Full Name
                                    </th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                        User Email
                                    </th>
                                </tr>
                                </thead>
                                <tbody className="bg-white divide-y divide-gray-200">
                                {deleteRequests.map((request) => (
                                    <tr key={request.id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                                                {request.resource}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {request.operation}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-500">
                                            {new Date(request.timestamp).toLocaleString()}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {request.userFullName}
                                        </td>
                                        <td className="px-6 py-4 text-sm text-gray-900">
                                            {request.userEmail}
                                        </td>
                                    </tr>
                                ))}
                                </tbody>
                            </table>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default DeleteRequest;