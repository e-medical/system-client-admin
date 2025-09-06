import { useEffect, useState } from "react";
import Cookies from "js-cookie";
import toast from "react-hot-toast";
import { updateFrontDeskOfficer, type UpdateFrontDeskOfficerDto } from "../../services/frontDeskOfficerService";

interface UpdateFrontdeskModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (updated: any) => void;
    onRefresh?: () => void;
    selectedOfficer: any;
}

export default function UpdateFrontdeskModal({
                                                 isOpen,
                                                 onClose,
                                                 onUpdate,
                                                 onRefresh,
                                                 selectedOfficer,
                                             }: UpdateFrontdeskModalProps) {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        contactNumber: "",
    });

    const [initialData, setInitialData] = useState<typeof formData | null>(null);
    const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (selectedOfficer) {
            const initData = {
                firstName: selectedOfficer.firstName || "",
                lastName: selectedOfficer.lastName || "",
                email: selectedOfficer.email || "",
                contactNumber: selectedOfficer.contactNumber || "",
            };
            setFormData(initData);
            setInitialData(initData);
        }
    }, [selectedOfficer]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        if (name === "contactNumber") {
            // Allow only digits by removing non-digit characters
            const digitsOnly = value.replace(/\D/g, "");
            setFormData((prev) => ({ ...prev, [name]: digitsOnly }));
        } else {
            setFormData((prev) => ({ ...prev, [name]: value }));
        }
    };

    const validateForm = () => {
        const errors: { [key: string]: string } = {};
        if (!formData.firstName.trim()) errors.firstName = "First name is required.";
        if (!formData.lastName.trim()) errors.lastName = "Last name is required.";
        if (!formData.contactNumber.trim()) {
            errors.contactNumber = "Contact number is required.";
        } else if (!/^\d{10}$/.test(formData.contactNumber)) {
            errors.contactNumber = "Contact must be exactly 10 digits.";
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const hasChanges = () => {
        if (!initialData) return false;
        return Object.keys(formData).some(
            (key) =>
                formData[key as keyof typeof formData] !==
                initialData[key as keyof typeof formData]
        );
    };

    const handleSubmit = async () => {
        if (!validateForm()) return;
        setIsLoading(true);

        let hospitalBranchId = "";
        const currentUser = Cookies.get("currentUser");
        if (currentUser) {
            try {
                const parsed = JSON.parse(currentUser);
                hospitalBranchId = parsed?.hospital?.propertyId || "";
            } catch {
                console.error("Failed to parse currentUser cookie");
            }
        }

        const payload: UpdateFrontDeskOfficerDto = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            contactNumber: formData.contactNumber,
            hospitalBranchId,
        };

        try {
            const response = await updateFrontDeskOfficer(selectedOfficer._id, payload);
            toast.success("Front desk officer updated successfully.");
            onUpdate(response.data);
            onClose();
            if (typeof onRefresh === "function") {
                onRefresh();
            }
        } catch (error: any) {
            toast.error(error?.message || "Failed to update officer.");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white w-full max-w-3xl rounded-md p-4 shadow-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Update Front Desk Details</h2>
                    <button onClick={onClose} className="text-gray-600" disabled={isLoading}>
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-[14px]">
                    {[
                        { label: "First Name", name: "firstName" },
                        { label: "Last Name", name: "lastName" },
                        { label: "Email", name: "email", readOnly: true },
                        { label: "Contact Number", name: "contactNumber" },
                    ].map(({ label, name, readOnly }) => (
                        <div key={name}>
                            <label>{label}</label>
                            <input
                                name={name}
                                value={formData[name as keyof typeof formData] || ""}
                                onChange={handleChange}
                                readOnly={readOnly}
                                inputMode={name === "contactNumber" ? "numeric" : undefined}
                                pattern={name === "contactNumber" ? "[0-9]*" : undefined}
                                className={`border rounded p-2 w-full text-[12px] ${
                                    readOnly ? "bg-gray-100 cursor-not-allowed" : ""
                                }`}
                                disabled={isLoading}
                            />
                            {formErrors[name] && (
                                <p className="text-sm text-red-500 mt-1">{formErrors[name]}</p>
                            )}
                        </div>
                    ))}
                </div>

                <div className="flex justify-end gap-2 mt-6">
                    <button
                        onClick={handleSubmit}
                        className="bg-secondary text-white px-4 py-2 rounded text-sm hover:bg-secondary-dark"
                        disabled={isLoading || !hasChanges()}
                    >
                        {isLoading ? "Updating..." : "Update"}
                    </button>
                    <button
                        onClick={onClose}
                        className="border border-gray-300 px-4 py-2 rounded text-sm"
                        disabled={isLoading}
                    >
                        Cancel
                    </button>
                </div>
            </div>
        </div>
    );
}
