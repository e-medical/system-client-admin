// import { useState, useEffect } from "react";
//
// let channelCounter = 1;
//
// const allDoctors = ["Dr. Sadun Perera", "Dr. Hansaka Silva", "Dr. Kavindu Jayasuriya"];
//
//
// export default function NewAppointmentModal({ isOpen, onClose, onAdd }: any) {
//     const [formData, setFormData] = useState({
//         name: "",
//         nic: "",
//         age: "",
//         contact: "",
//         address: "",
//         email: "",
//         doctor: "",
//         time: "",
//         date: "",
//         fee: "",
//         verifiedBy: "Saman Silva",
//         statusColor: "bg-cyan-200 text-cyan-700",
//     });
//
//     const [nextChannel, setNextChannel] = useState("");
//     const [doctorSuggestions, setDoctorSuggestions] = useState<string[]>([]);
//
//
//     useEffect(() => {
//         if (isOpen) {
//             const next = `CN${channelCounter.toString().padStart(3, "0")}`;
//             setNextChannel(next);
//         }
//     }, [isOpen]);
//
//     const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//         const { name, value } = e.target;
//         setFormData((prev) => ({ ...prev, [name]: value }));
//
//         if (name === "doctor") {
//             if (value.trim().length > 0) {
//                 const filtered = allDoctors.filter((doc) =>
//                     doc.toLowerCase().includes(value.toLowerCase())
//                 );
//                 setDoctorSuggestions(filtered);
//             } else {
//                 setDoctorSuggestions([]); // Clear suggestions if input is empty
//             }
//         }
//     };
//
//
//     const handleDoctorSelect = (doctor: string) => {
//         setFormData((prev) => ({ ...prev, doctor }));
//         setDoctorSuggestions([]);
//     };
//
//     const handleSubmit = (e: React.FormEvent) => {
//         e.preventDefault();
//
//         onAdd({ ...formData, channel: nextChannel });
//         channelCounter++;
//
//         setFormData({
//             name: "",
//             nic: "",
//             age: "",
//             contact: "",
//             address: "",
//             email: "",
//             doctor: "",
//             time: "",
//             date: "",
//             fee: "",
//             verifiedBy: "Saman Silva",
//             statusColor: "bg-cyan-200 text-cyan-700",
//         });
//
//         onClose();
//     };
//
//     if (!isOpen) return null;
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
//                 <h2 className="text-xl font-semibold mb-4">Appointment Overview</h2>
//
//                 <form onSubmit={handleSubmit}>
//
//
//                     <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[16px]">
//                         <div>
//                             <label className="block text-gray-700 text-[14px] mb-1">Channel Number</label>
//                             <input
//                                 type="text"
//                                 value={nextChannel}
//                                 disabled
//                                 className="border border-gray-300 px-3 py-2 rounded  text-sm bg-gray-100 cursor-not-allowed"
//                             />
//                         </div>
//                         {[
//                             {label: "Patient Name", name: "name"},
//                             {label: "NIC", name: "nic"},
//                             {label: "Age", name: "age"},
//                             {label: "Contact Number", name: "contact"},
//                             {label: "Address", name: "address"},
//                             {label: "Email Address", name: "email"},
//                         ].map(({label, name}) => (
//                             <div key={name}>
//                                 <label className="block text-gray-700 text-[14px] mb-1">{label}</label>
//                                 <input
//                                     name={name}
//                                     value={formData[name as keyof typeof formData]}
//                                     onChange={handleChange}
//                                     className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                                 />
//                             </div>
//                         ))}
//
//                         {/* Doctor search input */}
//                         <div className="relative">
//                             <label className="block text-gray-700 text-[14px] mb-1">Doctor</label>
//                             <div className="relative">
//                             <span className="absolute inset-y-0 left-0 flex items-center pl-2 text-gray-500">
//                             <span className="material-symbols-outlined text-[18px]">search</span>
//                              </span>
//                                 <input
//                                     name="doctor"
//                                     value={formData.doctor}
//                                     onChange={handleChange}
//                                     autoComplete="off"
//                                     placeholder="Search Doctor"
//                                     className="border border-gray-300 pl-8 pr-3 py-2 rounded w-full text-sm"
//                                 />
//                             </div>
//                             {formData.doctor.length > 0 && doctorSuggestions.length > 0 && (
//                                 <ul className="absolute z-10 bg-white border border-gray-300 rounded w-full mt-1 max-h-32 overflow-y-auto text-sm">
//                                     {doctorSuggestions.map((doc, index) => (
//                                         <li
//                                             key={index}
//                                             className="px-3 py-1 hover:bg-gray-100 cursor-pointer"
//                                             onClick={() => handleDoctorSelect(doc)}
//                                         >
//                                             {doc}
//                                         </li>
//                                     ))}
//                                 </ul>
//                             )}
//                         </div>
//
//
//                         {[
//                             {label: "Schedule Time", name: "time", placeholder: "3:40PM"},
//                             {label: "Schedule Date", name: "date", type: "date"},
//                             {label: "Channel Fee (LKR)", name: "fee"},
//                         ].map(({label, name, type = "text", placeholder}) => (
//                             <div key={name}>
//                                 <label className="block text-gray-700 text-[14px] mb-1">{label}</label>
//                                 <input
//                                     name={name}
//                                     type={type}
//                                     placeholder={placeholder}
//                                     value={formData[name as keyof typeof formData]}
//                                     onChange={handleChange}
//                                     className="border border-gray-300 px-3 py-2 rounded w-full text-sm"
//                                 />
//                             </div>
//                         ))}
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
//                         <button type="submit" className="bg-secondary text-white px-4 py-2 rounded">
//                             Create
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// }
