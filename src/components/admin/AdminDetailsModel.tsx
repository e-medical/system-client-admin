import { useEffect, useState } from "react";

interface AdminDetailsModelProps {
    open: boolean;
    onClose: () => void;
    data: any | null;
}

// Optional: Format date helper if you want to show formatted dates
const formatDate = (isoDate: string | undefined) => {
    if (!isoDate) return "";
    const date = new Date(isoDate);
    return `${date.getMonth() + 1}/${date.getDate()}/${date.getFullYear()}`;
};

export default function AdminDetailsModel({
                                              open,
                                              onClose,
                                              data,
                                          }: AdminDetailsModelProps) {
    const [adminDetails, setAdminDetails] = useState<any | null>(null);

    useEffect(() => {
        if (data) setAdminDetails(data);
    }, [data]);

    if (!open || !adminDetails) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-md w-full max-w-2xl shadow-lg relative">
                <button
                    className="absolute top-2 right-2 text-xl hover:text-gray-600"
                    onClick={onClose}
                    aria-label="Close"
                >
                    &times;
                </button>
                <h2 className="text-xl font-semibold mb-4">Admin Details</h2>

                <form>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[16px]">
                        {[

                            { label: "First Name", value: adminDetails.firstName || "" },
                            { label: "Last Name", value: adminDetails.lastName || "" },
                            { label: "Email", value: adminDetails.userEmail || "" },
                            // { label: "Contact", value: adminDetails.contact || "" },
                            {
                                label: "Registered Date",
                                value: formatDate(adminDetails.createdAt),
                            },

                        ].map(({ label, value }, idx) => (
                            <div key={idx}>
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
