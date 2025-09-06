import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { createAdmin } from "../../services/adminService";

interface NewAdminModelProps {
    isOpen: boolean;
    onClose: () => void;
    onRefresh?: () => void; // optional refresh callback
}

interface FormData {
    firstName: string;
    lastName: string;
    email: string;
}

export default function NewAdminModel({
                                          isOpen,
                                          onClose,
                                          onRefresh = () => {},
                                      }: NewAdminModelProps) {
    const [formData, setFormData] = useState<FormData>({
        firstName: "",
        lastName: "",
        email: "",
    });
    const [formErrors, setFormErrors] = useState<Partial<Record<keyof FormData, string>>>({});
    const [isLoading, setIsLoading] = useState(false);

    useEffect(() => {
        if (isOpen) {
            setFormData({ firstName: "", lastName: "", email: "" });
            setFormErrors({});
        }
    }, [isOpen]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const validate = () => {
        const errors: Partial<Record<keyof FormData, string>> = {};
        if (!formData.firstName.trim()) errors.firstName = "First name is required.";
        if (!formData.email.trim()) errors.email = "Email is required.";
        else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email))
            errors.email = "Invalid email format.";
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!validate()) return;

        setIsLoading(true);
        try {
            const res = await createAdmin(formData);
            if (res.success) {
                toast.success(res.message || "Admin created successfully");
                onRefresh();
                onClose();
            } else {
                toast.error(res.message || "Failed to create admin");
            }
        } catch (err: any) {
            console.error(err);
            toast.error(err?.message || "Error occurred while creating admin");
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
                    aria-label="Close modal"
                >
                    &times;
                </button>
                <h2 className="text-xl font-semibold mb-4">Add New Admin</h2>
                <form onSubmit={handleSubmit}>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[
                            { label: "First Name", name: "firstName", type: "text" },
                            { label: "Last Name", name: "lastName", type: "text" },
                            { label: "Email", name: "email", type: "email" },
                        ].map(({ label, name, type }) => (
                            <div key={name}>
                                <label className="block text-gray-700 mb-1 text-sm">{label}</label>
                                <input
                                    name={name}
                                    type={type}
                                    value={(formData as any)[name]}
                                    onChange={handleChange}
                                    className={`border px-3 py-2 rounded w-full text-sm ${
                                        formErrors[name as keyof FormData] ? "border-red-500" : "border-gray-300"
                                    }`}
                                    disabled={isLoading}
                                />
                                {formErrors[name as keyof FormData] && (
                                    <p className="text-xs text-red-500 mt-1">{formErrors[name as keyof FormData]}</p>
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
