import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Cookies from "js-cookie";
import { createFrontDeskOfficer } from "../../services/frontDeskOfficerService";
import type { CreateFrontDeskOfficerDto } from "../../services/frontDeskOfficerService";

interface NewFrontDeskOfficerModelProps {
    isOpen: boolean;
    onClose: () => void;
    onRefresh?: () => void;  // optional now
}

export default function NewFrontDeskOfficerModel({
                                                     isOpen,
                                                     onClose,
                                                     onRefresh = () => {}, // default noop function
                                                 }: NewFrontDeskOfficerModelProps) {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        contactNumber: "",
    });
    const [formErrors, setFormErrors] = useState<{ [k: string]: string }>({});
    const [isLoading, setIsLoading] = useState(false);

    let hospitalBranchId = "";
    const currentUser = Cookies.get("currentUser");
    if (currentUser) {
        try {
            const parsed = JSON.parse(currentUser);
            hospitalBranchId = parsed?.hospital?.propertyId || "";
        } catch {
            console.error("Failed to parse currentUser");
        }
    }

    useEffect(() => {
        if (isOpen) {
            setFormData({ firstName: "", lastName: "", email: "", contactNumber: "" });
            setFormErrors({});
        }
    }, [isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((p) => ({ ...p, [name]: value }));
    };

    const validate = () => {
        const errs: { [k: string]: string } = {};
        if (!formData.firstName.trim()) errs.firstName = "First name is required.";
        if (!formData.lastName.trim()) errs.lastName = "Last name is required.";
        if (!formData.email.trim()) errs.email = "Email is required.";
        else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email))
            errs.email = "Invalid email format.";
        if (!formData.contactNumber.trim()) errs.contactNumber = "Contact number is required.";
        else if (!/^\d{10}$/.test(formData.contactNumber))
            errs.contactNumber = "Contact must be exactly 10 digits.";
        setFormErrors(errs);
        return Object.keys(errs).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        const payload: CreateFrontDeskOfficerDto = {
            firstName: formData.firstName,
            lastName: formData.lastName,
            email: formData.email,
            contactNumber: formData.contactNumber,
            hospitalBranchId,
        };

        setIsLoading(true);
        try {
            const res = await createFrontDeskOfficer(payload);
            if (res.success) {
                toast.success(res.message || "Created successfully");
                onRefresh();
                onClose();
            } else {
                toast.error(res.message || "Failed to create");
            }
        } catch (err: any) {
            console.error(err);
            toast.error(err?.message || "Error occurred");
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;
    return (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex justify-center items-center z-50">
            <div className="bg-white p-6 rounded-md w-full max-w-xl shadow-lg relative">
                <button
                    className="absolute top-2 right-2 text-xl"
                    onClick={onClose}
                    disabled={isLoading}
                >
                    &times;
                </button>
                <h2 className="text-xl font-semibold mb-4">Add New Front Desk Officer</h2>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { label: "First Name", name: "firstName", type: "text" },
                            { label: "Last Name", name: "lastName", type: "text" },
                            { label: "Email", name: "email", type: "email" },
                            {
                                label: "Contact Number",
                                name: "contactNumber",
                                type: "text",
                                inputMode: "numeric",
                                pattern: "[0-9]*",
                            },
                        ].map(({ label, name, type, ...rest }) => (
                            <div key={name}>
                                <label className="block text-gray-700 mb-1 text-sm">{label}</label>
                                <input
                                    name={name}
                                    type={type}
                                    value={(formData as any)[name]}
                                    onChange={(e) => {
                                        if (name === "contactNumber") {
                                            const nums = e.target.value.replace(/\D/g, "");
                                            setFormData((p) => ({ ...p, contactNumber: nums }));
                                        } else handleChange(e);
                                    }}
                                    inputMode={(rest as any).inputMode}
                                    pattern={(rest as any).pattern}
                                    className={`border px-3 py-2 rounded w-full text-sm ${
                                        formErrors[name] ? "border-red-500" : "border-gray-300"
                                    }`}
                                    disabled={isLoading}
                                />
                                {formErrors[name] && (
                                    <p className="text-xs text-red-500 mt-1">{formErrors[name]}</p>
                                )}
                            </div>
                        ))}
                    </div>
                    <div className="flex justify-end gap-2 mt-6">
                        <button
                            type="submit"
                            className="bg-[#4AA7AC] text-white px-4 py-2 rounded disabled:opacity-50"
                            disabled={isLoading}
                        >
                            {isLoading ? "Creating..." : "Create"}
                        </button>
                        <button
                            type="button"
                            onClick={onClose}
                            className="bg-gray-300 px-4 py-2 rounded hover:bg-gray-400"
                            disabled={isLoading}
                        >
                            Cancel
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
