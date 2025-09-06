import { useEffect, useState } from "react";
import { updateDoctor } from "../../services/doctorService";
import type { UpdateDoctorDto } from "../../services/doctorService";
import toast from "react-hot-toast";

interface EditableDoctor {
    id: string;
    slmcNumber: string;
    firstName: string;
    lastName: string;
    email: string;
    specialization: string;
    channelFee: string;
    contactNumber: string;
    qualification: string;
    experience: string;
    addDigitalTextPrescription: boolean;
    addManualPrescription: boolean;
    hospitalBranchId: string;
    isActive: boolean;
}

interface UpdateDoctorModalProps {
    isOpen: boolean;
    onClose: () => void;
    onUpdate: (doctor: EditableDoctor) => void;
    selectedDoctor: EditableDoctor | null;
    propertyId: string;
    onRefresh: () => void;
}

export default function UpdateDoctorModal({
                                              isOpen,
                                              onClose,
                                              onUpdate,
                                              selectedDoctor,
                                              propertyId,
                                              onRefresh,
                                          }: UpdateDoctorModalProps) {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        slmcNumber: "",
        email: "",
        specialization: "",
        qualification: "",
        experience: "",
        contactNumber: "",
        channelFee: "",
        addDigitalTextPrescription: true,
        addManualPrescription: true,
    });

    const [initialData, setInitialData] = useState<typeof formData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [formErrors, setFormErrors] = useState<{ [key: string]: string }>({});

    useEffect(() => {
        if (selectedDoctor) {
            const initData = {
                firstName: selectedDoctor.firstName || "",
                lastName: selectedDoctor.lastName || "",
                slmcNumber: selectedDoctor.slmcNumber || "",
                email: selectedDoctor.email || "",
                specialization: selectedDoctor.specialization || "",
                qualification: selectedDoctor.qualification || "",
                experience: selectedDoctor.experience || "",
                contactNumber: selectedDoctor.contactNumber || "",
                channelFee: selectedDoctor.channelFee || "",
                addDigitalTextPrescription: selectedDoctor.addDigitalTextPrescription ?? true,
                addManualPrescription: selectedDoctor.addManualPrescription ?? true,
            };
            setFormData(initData);
            setInitialData(initData);
        }
    }, [selectedDoctor]);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const toggleDigitalTextPrescription = () =>
        setFormData((prev) => ({
            ...prev,
            addDigitalTextPrescription: !prev.addDigitalTextPrescription,
        }));

    const toggleManualPrescription = () =>
        setFormData((prev) => ({
            ...prev,
            addManualPrescription: !prev.addManualPrescription,
        }));

    const hasChanges = () => {
        if (!initialData) return false;
        return Object.keys(formData).some(
            (key) => formData[key as keyof typeof formData] !== initialData[key as keyof typeof formData]
        );
    };

    const validateForm = () => {
        const errors: { [key: string]: string } = {};
        if (!formData.firstName.trim()) errors.firstName = "First name is required.";
        if (!formData.lastName.trim()) errors.lastName = "Last name is required.";
        if (!formData.email.trim()) {
            errors.email = "Email is required.";
        } else if (!/^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/.test(formData.email)) {
            errors.email = "Invalid email format.";
        }
        if (!formData.specialization.trim()) errors.specialization = "Specialization is required.";
        if (!formData.slmcNumber.trim()) errors.slmcNumber = "SLMC Number is required.";
        if (!formData.channelFee.trim()) {
            errors.channelFee = "Channel Fee is required.";
        } else if (!/^\d+(\.\d{1,2})?$/.test(formData.channelFee)) {
            errors.channelFee = "Channel Fee must be a valid number (e.g., 100.00).";
        }
        if (!formData.contactNumber.trim()) {
            errors.contactNumber = "Contact number is required.";
        } else if (!/^\d{10}$/.test(formData.contactNumber)) {
            errors.contactNumber = "Contact number must be exactly 10 digits.";
        }
        setFormErrors(errors);
        return Object.keys(errors).length === 0;
    };

    const handleSubmit = async () => {
        if (!validateForm() || !selectedDoctor) return;
        setIsLoading(true);

        const payload: UpdateDoctorDto = {
            firstName: formData.firstName.trim() || undefined,
            lastName: formData.lastName.trim() || undefined,
            specialization: formData.specialization.trim() || undefined,
            qualification: formData.qualification.trim() || undefined,
            experience: formData.experience ? parseInt(formData.experience, 10) : undefined,
            contactNumber: formData.contactNumber.trim() || undefined,
            email: formData.email.trim() || undefined,
            hospitalBranchId: propertyId || undefined,
            slmcNumber: formData.slmcNumber.trim() || undefined,
            channelFee: formData.channelFee ? parseFloat(formData.channelFee) : undefined,
            addDigitalTextPrescription: formData.addDigitalTextPrescription,
            addManualPrescription: formData.addManualPrescription,
        };

        try {
            const response = await updateDoctor(selectedDoctor.id, payload);
            const updatedDoctor: EditableDoctor = {
                id: response.data.id,
                slmcNumber: response.data.slmcNumber || "",
                firstName: response.data.firstName || "",
                lastName: response.data.lastName || "",
                email: response.data.email || "",
                specialization: response.data.specialization || "",
                qualification: response.data.qualification || "",
                experience: response.data.experience?.toString() || "",
                contactNumber: response.data.contactNumber || "",
                channelFee: response.data.channelFee?.toString() || "",
                hospitalBranchId: response.data.hospitalBranchId || "",
                addDigitalTextPrescription: response.data.addDigitalTextPrescription ?? true,
                addManualPrescription: response.data.addManualPrescription ?? true,
                isActive: response.data.isActive ?? true,
            };

            toast.success(response.message || "Doctor updated successfully.");
            onUpdate(updatedDoctor);
            onClose();
            onRefresh();
        } catch (error: unknown) {
            toast.error(
                error instanceof Error ? error.message : "Failed to update doctor."
            );
        } finally {
            setIsLoading(false);
        }
    };

    if (!isOpen) return null;

    const fields = [
        { name: "firstName", label: "First Name" },
        { name: "lastName", label: "Last Name" },
        { name: "slmcNumber", label: "SLMC Number" },
        { name: "email", label: "Email" },
        { name: "specialization", label: "Specialization" },
        { name: "qualification", label: "Qualification" },
        { name: "experience", label: "Experience (Years)", inputMode: "numeric" as const },
        { name: "contactNumber", label: "Contact Number", inputMode: "numeric" as const },
        { name: "channelFee", label: "Channel Fee", inputMode: "decimal" as const },
    ];

    return (
        <div className="fixed inset-0 z-50 bg-black bg-opacity-50 flex items-center justify-center">
            <div className="bg-white w-full max-w-3xl rounded-md p-4 shadow-md">
                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Update Doctor Details</h2>
                    <button onClick={onClose} className="text-gray-600" disabled={isLoading}>
                        <span className="material-symbols-outlined text-2xl">close</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-[14px]">
                    {fields.map(({ name, label, inputMode }) => (
                        <div key={name}>
                            <label className="block text-gray-700 text-[14px] mb-1">{label}</label>
                            <input
                                name={name}
                                value={String(formData[name as keyof typeof formData] ?? "")}
                                onChange={(e) => {
                                    if (["contactNumber", "channelFee", "experience"].includes(name)) {
                                        const value = e.target.value.replace(/[^0-9.]/g, "");
                                        setFormData((prev) => ({ ...prev, [name]: value }));
                                    } else {
                                        handleChange(e);
                                    }
                                }}
                                inputMode={inputMode}
                                pattern={
                                    name === "contactNumber"
                                        ? "[0-9]{10}"
                                        : name === "channelFee"
                                            ? "[0-9]+([.][0-9]{1,2})?"
                                            : undefined
                                }
                                disabled={name === "slmcNumber" || name === "email"}
                                readOnly={name === "email"}
                                className="border rounded p-2 w-full text-[12px]"
                            />
                            {formErrors[name] && (
                                <p className="text-sm text-red-500 mt-1">{formErrors[name]}</p>
                            )}
                        </div>
                    ))}
                </div>

                <div className="flex flex-col xl:flex-row gap-12 mt-5">
                    {/* Digital */}
                    <div className="border rounded-md p-4 flex-1 flex items-center justify-between">
                        <span className="text-sm font-medium">Add Digital Text Prescription</span>
                        <label className="inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only"
                                checked={formData.addDigitalTextPrescription}
                                onChange={toggleDigitalTextPrescription}
                                disabled={isLoading}
                            />
                            <div
                                className={`w-10 h-5 bg-gray-300 rounded-full relative transition-all duration-300 ${
                                    formData.addDigitalTextPrescription ? "bg-green-500" : ""
                                }`}
                            >
                                <div
                                    className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-md transition-transform ${
                                        formData.addDigitalTextPrescription ? "translate-x-5" : ""
                                    }`}
                                />
                            </div>
                        </label>
                    </div>

                    {/* Manual */}
                    <div className="border rounded-md p-4 flex-1 flex items-center justify-between">
                        <span className="text-sm font-medium">Add Manual Prescription</span>
                        <label className="inline-flex items-center cursor-pointer">
                            <input
                                type="checkbox"
                                className="sr-only"
                                checked={formData.addManualPrescription}
                                onChange={toggleManualPrescription}
                                disabled={isLoading}
                            />
                            <div
                                className={`w-10 h-5 bg-gray-300 rounded-full relative transition-all duration-300 ${
                                    formData.addManualPrescription ? "bg-green-500" : ""
                                }`}
                            >
                                <div
                                    className={`absolute top-0.5 left-0.5 w-4 h-4 bg-white rounded-full shadow-md transition-transform ${
                                        formData.addManualPrescription ? "translate-x-5" : ""
                                    }`}
                                />
                            </div>
                        </label>
                    </div>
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
