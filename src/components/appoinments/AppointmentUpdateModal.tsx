// import { useEffect, useState } from "react";
//
// export default function AppointmentUpdateModal({ isOpen, onClose, selectedPatient, onUpdate }: any) {
//     const [formData, setFormData] = useState({
//         name: "",
//         nic: "",
//         age: "",
//         email: "",
//         contact: "",
//         address: "",
//         doctor: "",
//         time: "",
//         date: "",
//         status: "",
//         channel: "",
//         channelFee: "",
//     });
//
//     useEffect(() => {
//         if (selectedPatient) {
//             setFormData({
//                 name: selectedPatient.name || "",
//                 nic: selectedPatient.nic || "",
//                 age: selectedPatient.age || "",
//                 email: selectedPatient.email || "",
//                 contact: selectedPatient.contact || "",
//                 address: selectedPatient.address || "",
//                 doctor: selectedPatient.doctor || "",
//                 time: selectedPatient.time || "",
//                 date: selectedPatient.date || "",
//                 status: selectedPatient.status || "",
//                 channel: selectedPatient.channel || "",
//                 channelFee: selectedPatient.fee || "",
//             });
//         }
//     }, [selectedPatient]);
//
//     const handleChange = (e: any) => {
//         const { name, value } = e.target;
//         setFormData((prev) => ({ ...prev, [name]: value }));
//     };
//
//     if (!isOpen) return null;
//
//     return (
//         <div className="fixed inset-0 z-50 bg-black bg-opacity-30 flex justify-center items-center">
//             <div className="bg-white p-6 rounded-md w-full max-w-2xl shadow-lg relative">
//                 <button
//                     className="absolute top-2 right-2 text-xl"
//                     onClick={onClose}
//                     type="button"
//                     aria-label="Close"
//                 >
//                     &times;
//                 </button>
//                 <h2 className="text-xl font-semibold mb-4">Update Appointment</h2>
//
//                 <form>
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[16px]">
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Patient Name</label>
//                             <input
//                                 name="name"
//                                 value={formData.name}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">NIC</label>
//                             <input
//                                 name="nic"
//                                 value={formData.nic}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Age</label>
//                             <input
//                                 name="age"
//                                 value={formData.age}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Email</label>
//                             <input
//                                 name="email"
//                                 value={formData.email}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Contact Number</label>
//                             <input
//                                 name="contact"
//                                 value={formData.contact}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div className="md:col-span-2">
//                             <label className="block text-gray-700 text-[14px] mb-1">Address</label>
//                             <input
//                                 name="address"
//                                 value={formData.address}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Channel Number</label>
//                             <input
//                                 name="channel"
//                                 value={formData.channel}
//                                 readOnly
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm bg-gray-100 cursor-not-allowed"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Doctor</label>
//                             <input
//                                 name="doctor"
//                                 value={formData.doctor}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Time</label>
//                             <input
//                                 name="time"
//                                 value={formData.time}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Schedule Date</label>
//                             <input
//                                 type="date"
//                                 name="date"
//                                 value={formData.date}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Channel Fee</label>
//                             <input
//                                 name="channelFee"
//                                 value={formData.channelFee}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             />
//                         </div>
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Status</label>
//                             <select
//                                 name="status"
//                                 value={formData.status}
//                                 onChange={handleChange}
//                                 className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                             >
//                                 <option value="">Select Status</option>
//                                 <option value="New">New</option>
//                                 <option value="Complete">Complete</option>
//                                 <option value="Postpone">Postpone</option>
//                                 <option value="Canceled">Canceled</option>
//                             </select>
//                         </div>
//                     </div>
//
//                     <div className="flex justify-end gap-4 mt-6">
//                         <button
//                             type="button"
//                             onClick={onClose}
//                             className="border px-4 py-2 rounded hover:bg-gray-100"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="button"
//                             onClick={() => onUpdate && onUpdate(formData)}
//                             className="bg-secondary text-white px-4 py-2 rounded"
//                         >
//                             Update
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// }
