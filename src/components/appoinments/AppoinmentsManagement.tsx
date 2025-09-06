// import { useState } from "react";
// import AppoinmentsDetailsModel from "../appoinments/AppoinmentsDetailsModel.tsx";
// import AppointmentUpdateModal from "../appoinments/AppointmentUpdateModal.tsx";
// import DeleteConfirmationModal from "../appoinments/DeleteConfirmationModal.tsx";
// import NewAppointmentModal from "../appoinments/NewAppointmentModal.tsx";
//
// const initialData = [
//     {
//         nic: "980442063v",
//         name: "Mr Sadun Perera",
//         email: "sadun@example.com",
//         contact: "+94 567 890",
//         age: "45",
//         channel: "CN001",
//         verifiedBy: "Hansaka",
//         doctor: "Sadun Perera",
//         time: "3:40PM",
//         date: "2025/02/18",
//         address: "No. 123, Main Street, Colombo",
//         fee: "2500",
//         status: "Cancel",
//         statusColor: "bg-red-200 text-red-700",
//     },
//     {
//         nic: "960542863v",
//         name: "Mr Kavindu Silva",
//         email: "kavindu@example.com",
//         contact: "+94 776458954",
//         age: "35",
//         channel: "CN002",
//         verifiedBy: "Hansaka",
//         doctor: "Sadun Perera",
//         time: "4:40PM",
//         date: "2025/06/18",
//         address: "No. 125, Main Street, Maradana",
//         fee: "6500",
//         status: "New",
//         statusColor: "bg-[#64DBE1] text-[#056B70]",
//     },
// ];
//
// export default function AppoinmentsManagement() {
//     const [patientData, setPatientData] = useState(initialData);
//     const [modalVisible, setModalVisible] = useState(false);
//     const [editModalVisible, setEditModalVisible] = useState(false);
//     const [deleteModalVisible, setDeleteModalVisible] = useState(false);
//     const [selectedPatient, setSelectedPatient] = useState(null);
//     const [viewModalVisible, setViewModalVisible] = useState(false);
//
//     const handleAddPatient = (newPatient: any) => {
//         const lastChannel = patientData.length > 0
//             ? patientData[patientData.length - 1].channel
//             : null;
//
//         let newChannel = "CN001";
//         if (lastChannel && lastChannel.startsWith("CN")) {
//             const numberPart = parseInt(lastChannel.slice(2));
//             const nextNumber = numberPart + 1;
//             newChannel = "CN" + nextNumber.toString().padStart(3, "0");
//         }
//
//         const patientWithChannel = {
//             ...newPatient,
//             channel: newChannel,
//         };
//
//         setPatientData((prev) => [...prev, patientWithChannel]);
//     };
//
//     const handleUpdatePatient = (updatedPatient: any) => {
//         setPatientData((prev) =>
//             prev.map((p) => (p.nic === updatedPatient.nic ? updatedPatient : p))
//         );
//         setEditModalVisible(false);
//     };
//
//     const handleEditClick = (patient: any) => {
//         setSelectedPatient(patient);
//         setEditModalVisible(true);
//     };
//
//     const handleDeleteClick = (patient: any) => {
//         setSelectedPatient(patient);
//         setDeleteModalVisible(true);
//     };
//
//     const handleDeleteConfirm = () => {
//         if (!selectedPatient) return;
//
//         setPatientData((prev) =>
//             prev.filter((p) => p.nic !== selectedPatient.nic)
//         );
//         setDeleteModalVisible(false);
//         setSelectedPatient(null);
//     };
//
//
//     const handleViewClick = (patient: any) => {
//         setSelectedPatient(patient);
//         setViewModalVisible(true);
//     };
//
//     return (
//         <div className="p-2 border bg-white rounded-sm relative">
//             <NewAppointmentModal
//                 isOpen={modalVisible}
//                 onClose={() => setModalVisible(false)}
//                 onAdd={handleAddPatient}
//             />
//
//             <AppointmentUpdateModal
//                 isOpen={editModalVisible}
//                 onClose={() => setEditModalVisible(false)}
//                 onUpdate={handleUpdatePatient}
//                 selectedPatient={selectedPatient}
//             />
//
//             <DeleteConfirmationModal
//                 isOpen={deleteModalVisible}
//                 onClose={() => setDeleteModalVisible(false)}
//                 onConfirm={handleDeleteConfirm}
//             />
//
//             <AppoinmentsDetailsModel
//                 isOpen={viewModalVisible}
//                 onClose={() => setViewModalVisible(false)}
//                 selectedPatient={selectedPatient}
//             />
//
//             <div className="flex flex-col md:flex-row justify-between items-center gap-2 mb-4">
//                 <h2 className="text-[20px] font-semibold w-full md:w-auto text-center md:text-left">
//                     Patients Overview
//                 </h2>
//
//                 <div className="flex justify-center w-full md:w-auto">
//                     <input
//                         type="text"
//                         placeholder="Search NIC Number"
//                         className="border text-[12px] border-gray-300 rounded-lg px-3 py-2 w-80"
//                     />
//                 </div>
//
//                 <div className="flex gap-2 w-full md:w-auto justify-center md:justify-end">
//                     <button
//                         onClick={() => setModalVisible(true)}
//                         className="bg-secondary text-[14px] text-white px-3.5 py-2.5 rounded-sm flex items-center gap-1"
//                     >
//                         <span className="material-symbols-outlined text-[16px]">add</span>
//                         Add New
//                     </button>
//                     <button
//                         className="flex items-center border px-3.5 py-2.5 rounded-sm text-[14px] text-gray-600 hover:bg-gray-100">
//                         <span className="material-symbols-outlined text-[16px] mr-1">calendar_month</span>
//                         Weekly
//                         <span className="material-symbols-outlined font-thin text-[16px] ml-1">keyboard_arrow_down</span>
//                     </button>
//                 </div>
//             </div>
//
//             <div className="overflow-x-auto">
//                 <table className="min-w-full text-[13px] table-auto border bg-white">
//                     <thead className="bg-white">
//                     <tr className="text-left">
//                         {["NIC", "Patient Name", "Age", "Contact Num","Channel Num", "Verify By", "Doctor", "Schedule Time", "Schedule Date", "Status", "Actions"].map((heading, index) => (
//                             <th
//                                 key={index}
//                                 className="px-2 py-2 whitespace-nowrap font-medium text-[14px]"
//                             >
//                                 {heading}
//                             </th>
//                         ))}
//                     </tr>
//                     </thead>
//                     <tbody>
//                     {patientData.map((patient, index) => (
//                         <tr key={index} className="border-t">
//                             <td className="px-2 py-2 whitespace-nowrap">{patient.nic}</td>
//                             <td className="px-2 py-2 whitespace-nowrap">{patient.name}</td>
//                             <td className="px-2 py-2 whitespace-nowrap">{patient.age}</td>
//                             <td className="px-2 py-2 whitespace-nowrap">{patient.contact}</td>
//                             <td className="px-2 py-2 whitespace-nowrap">{patient.channel}</td>
//                             <td className="px-2 py-2 whitespace-nowrap">{patient.verifiedBy}</td>
//                             <td className="px-2 py-2 whitespace-nowrap">{patient.doctor}</td>
//                             <td className="px-2 py-2 whitespace-nowrap">{patient.time}</td>
//                             <td className="px-2 py-2 whitespace-nowrap">{patient.date}</td>
//                             <td className="px-2 py-2 whitespace-nowrap">
//                                 <span className={`text-[12px] px-2 py-1 rounded-full ${patient.statusColor}`}>
//                                     {patient.status}
//                                 </span>
//                             </td>
//                             <td className="px-2 py-2 whitespace-nowrap flex items-center gap-2">
//                                 <span className="material-symbols-outlined text-[16px] cursor-pointer"
//                                       onClick={() => handleViewClick(patient)}>visibility</span>
//                                 <span className="material-symbols-outlined text-[16px] cursor-pointer"
//                                       onClick={() => handleEditClick(patient)}>edit</span>
//                                 <span className="material-symbols-outlined text-red-500 text-[16px] cursor-pointer"
//                                       onClick={() => handleDeleteClick(patient)}>delete</span>
//                             </td>
//                         </tr>
//                     ))}
//                     </tbody>
//                 </table>
//             </div>
//         </div>
//     );
// }
