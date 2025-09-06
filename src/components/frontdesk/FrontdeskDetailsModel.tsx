import { useEffect, useState } from "react";
import type { FrontDeskOfficer } from "../../services/frontDeskOfficerService";

interface FrontdeskDetailsModelProps {
    open: boolean;
    onClose: () => void;
    data: FrontDeskOfficer | null;
}

// Helper to format ISO date
const formatDate = (isoDate: string) => {
    const date = new Date(isoDate);
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
};

export default function FrontdeskDetailsModel({
                                                  open,
                                                  onClose,
                                                  data,
                                              }: FrontdeskDetailsModelProps) {
    const [officerDetails, setOfficerDetails] = useState<FrontDeskOfficer | null>(null);

    useEffect(() => {
        if (data) {
            setOfficerDetails(data);
        }
    }, [data]);

    if (!open || !officerDetails) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-md w-full max-w-2xl shadow-lg relative">
                <button className="absolute top-2 right-2 text-xl" onClick={onClose}>
                    &times;
                </button>
                <h2 className="text-xl font-semibold mb-4">Front Desk Officer Details</h2>

                <form>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[16px]">
                        {[
                            { label: "First Name", value: officerDetails.firstName },
                            { label: "Last Name", value: officerDetails.lastName },
                            { label: "Email", value: officerDetails.email },
                            { label: "Contact", value: officerDetails.contactNumber },
                            {
                                label: "Registered Date",
                                value: formatDate(officerDetails.createdAt!),
                            },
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
                </form>
            </div>
        </div>
    );
}
