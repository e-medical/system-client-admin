// interface ViewAppointmentModalProps {
//     isOpen: boolean;
//     onClose: () => void;
//     selectedPatient: {
//         name: string;
//         nic: string;
//         contact: string;
//         address: string;
//         email?: string;
//         channel: string;
//         doctor: string;
//         time: string;
//         date: string;
//         fee: string;
//         age?: string; // ✅ Added age field
//         status: string;
//         verifiedBy?: string;
//     } | null;
// }
//
// export default function AppoinmentsDetailsModel({ isOpen, onClose, selectedPatient }: ViewAppointmentModalProps) {
//     if (!isOpen || !selectedPatient) return null;
//
//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
//             <div className="bg-white p-6 rounded-md w-full max-w-2xl shadow-lg relative">
//                 <button
//                     className="absolute top-2 right-2 text-xl"
//                     onClick={onClose}
//                     type="button"
//                     aria-label="Close"
//                 >
//                     &times;
//                 </button>
//                 <h2 className="text-xl font-semibold mb-4">Appointment Details</h2>
//
//                 <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[16px]">
//                     {[
//                         { label: "Patient Name", value: selectedPatient.name },
//                         { label: "NIC", value: selectedPatient.nic },
//                         { label: "Contact Number", value: selectedPatient.contact },
//                         { label: "Address", value: selectedPatient.address },
//                         { label: "Email Address", value: selectedPatient.email || "" },
//                         { label: "Channel Number", value: selectedPatient.channel },
//                         { label: "Doctor", value: selectedPatient.doctor },
//                         { label: "Schedule Time", value: selectedPatient.time },
//                         { label: "Schedule Date", value: selectedPatient.date },
//                         { label: "Channel Fee (LKR)", value: selectedPatient.fee },
//                         { label: "Age", value: selectedPatient.age || "-" }, // ✅ Display age if available
//                         { label: "Status", value: selectedPatient.status },
//                         { label: "Verified By", value: selectedPatient.verifiedBy || "-" },
//                     ].map(({ label, value }) => (
//                         <div key={label}>
//                             <label className="block text-gray-700 text-[14px] mb-1">{label}</label>
//                             <input
//                                 type="text"
//                                 value={value}
//                                 disabled
//                                 readOnly
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm bg-gray-100 cursor-not-allowed"
//                             />
//                         </div>
//                     ))}
//                 </div>
//             </div>
//         </div>
//     );
// }
