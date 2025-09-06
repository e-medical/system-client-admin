import { Switch } from "@mui/material";
import type { FC } from "react";

export interface DoctorDetailsData {
    registraionnum: string;
    doctorname: string;
    username: string;
    date: string;
    category: string;
    channelfee: number;
    contact: string;
    addDigitalTextPrescription: boolean;
    addManualPrescription: boolean;
}

interface PrescriptionDetailsModalProps {
    open: boolean;
    onClose: () => void;
    data: DoctorDetailsData | null;
}

const DoctorDetailsModel: FC<PrescriptionDetailsModalProps> = ({
                                                                   open,
                                                                   onClose,
                                                                   data,
                                                               }) => {
    if (!open || !data) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-md w-full max-w-2xl shadow-lg relative">
                <button className="absolute top-2 right-2 text-xl" onClick={onClose}>
                    &times;
                </button>
                <h2 className="text-xl font-semibold mb-4">Doctor Details</h2>

                <form>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[16px]">
                        {[
                            { label: "SLMC Number", value: data.registraionnum },
                            { label: "Doctor Name", value: data.doctorname },
                            { label: "Email", value: data.username },
                            { label: "Category", value: data.category },
                            { label: "Channel Fee", value: data.channelfee.toString() },
                            { label: "Contact", value: data.contact },
                        ].map(({ label, value }, index) => (
                            <div key={index}>
                                <label className="block text-gray-700 text-[14px] mb-1">{label}</label>
                                <input
                                    type="text"
                                    value={value}
                                    readOnly
                                    className="border px-3 py-2 rounded w-full text-sm border-gray-300 bg-gray-100"
                                />
                            </div>
                        ))}
                    </div>

                    <div className="flex flex-col xl:flex-row gap-12 mt-5">
                        <div className="flex flex-col xl:flex-row gap-12 mt-5">
                            {/* Digital Prescription (readonly) */}
                            <div className="border rounded-md p-4 flex-1 flex items-center justify-between">
                                <span className="text-sm font-medium">Add Digital Text Prescription</span>
                                <Switch
                                    checked={data.addDigitalTextPrescription}
                                    color="success"
                                    disabled
                                />
                            </div>

                            {/* Manual Prescription (readonly) */}
                            <div className="border rounded-md p-4 flex-1 flex items-center justify-between">
                                <span className="text-sm font-medium">Add Manual Prescription</span>
                                <Switch
                                    checked={data.addManualPrescription}
                                    color="success"
                                    disabled
                                />
                            </div>
                        </div>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default DoctorDetailsModel;
