import { useEffect, useState } from "react";
import NewDoctorModel from "./NewDoctorModel.tsx";
import UpdateDoctorModal from "./UpdateDoctorModal.tsx";
import DeleteConfirmationModal from "./DeleteConfirmationModal.tsx";
import DoctorDetailsModel from "./DoctorDetailsModel.tsx";
import type  { DoctorDetailsData } from "./DoctorDetailsModel.tsx";
import Switch from "@mui/material/Switch";
import toast from "react-hot-toast";

import {
    getAllDoctors,
    deleteDoctor,
    toggleDoctorStatus,
    type Doctor,
} from "../../services/doctorService";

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

export default function DoctorManagement() {
    const [doctorData, setDoctorData] = useState<Doctor[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [addModalOpen, setAddModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [detailsModalOpen, setDetailsModalOpen] = useState(false);
    const [selectedDoctor, setSelectedDoctor] = useState<EditableDoctor | null>(null);
    const [selectedDoctorModel, setSelectedDoctorModel] = useState<DoctorDetailsData | null>(null);
    const [searchID, setSearchID] = useState("");

    useEffect(() => {
        fetchDoctors();
    }, []);

    const fetchDoctors = async () => {
        setIsLoading(true);
        try {
            const response = await getAllDoctors();
            setDoctorData(response.data);
        } catch (error) {
            console.error("Error fetching doctors:", error);
            toast.error("Failed to load doctors.");
        } finally {
            setIsLoading(false);
        }
    };

    const handleAddDoctor = (newDoctor: Doctor) => {
        setDoctorData((prev) => [...prev, newDoctor]);
    };

    const handleUpdateDoctor = (updatedDoctor: EditableDoctor) => {
        setDoctorData((prev) =>
            prev.map((d) =>
                d.id === updatedDoctor.id
                    ? {
                        ...d,
                        firstName: updatedDoctor.firstName,
                        lastName: updatedDoctor.lastName,
                        slmcNumber: updatedDoctor.slmcNumber,
                        email: updatedDoctor.email,
                        specialization: updatedDoctor.specialization,
                        qualification: updatedDoctor.qualification,
                        experience: updatedDoctor.experience ? parseInt(updatedDoctor.experience, 10) : undefined,
                        contactNumber: updatedDoctor.contactNumber,
                        channelFee: updatedDoctor.channelFee ? parseFloat(updatedDoctor.channelFee) : undefined,
                        addDigitalTextPrescription: updatedDoctor.addDigitalTextPrescription,
                        addManualPrescription: updatedDoctor.addManualPrescription,
                        hospitalBranchId: updatedDoctor.hospitalBranchId,
                        isActive: updatedDoctor.isActive,
                    }
                    : d
            )
        );
        setEditModalOpen(false);
    };

    const handleEditClick = (doctor: Doctor) => {
        const mappedDoctor: EditableDoctor = {
            id: doctor.id,
            slmcNumber: doctor.slmcNumber || "",
            firstName: doctor.firstName || "",
            lastName: doctor.lastName || "",
            email: doctor.email || "",
            specialization: doctor.specialization || "",
            qualification: doctor.qualification || "",
            experience: doctor.experience?.toString() || "",
            contactNumber: doctor.contactNumber || "",
            channelFee: doctor.channelFee?.toString() || "",
            addDigitalTextPrescription: doctor.addDigitalTextPrescription ?? true,
            addManualPrescription: doctor.addManualPrescription ?? true,
            hospitalBranchId: doctor.hospitalBranchId || "",
            isActive: doctor.isActive ?? true,
        };
        setSelectedDoctor(mappedDoctor);
        setEditModalOpen(true);
    };

    const handleViewDoctor = (doctor: Doctor) => {
        const mappedDoctor: DoctorDetailsData = {
            registraionnum: doctor.slmcNumber ?? "",
            doctorname: `${doctor.firstName ?? ""} ${doctor.lastName ?? ""}`.trim(),
            username: doctor.email,
            date: doctor.createdAt ? new Date(doctor.createdAt).toISOString().split("T")[0] : "",
            category: doctor.specialization ?? "-",
            channelfee: doctor.channelFee ?? 0,
            contact: doctor.contactNumber ?? "",
            addDigitalTextPrescription: doctor.addDigitalTextPrescription,
            addManualPrescription: doctor.addManualPrescription,
        };
        setSelectedDoctorModel(mappedDoctor);
        setDetailsModalOpen(true);
    };

    const handleDeleteClick = (doctor: Doctor) => {
        const mappedDoctor: EditableDoctor = {
            id: doctor.id,
            slmcNumber: doctor.slmcNumber || "",
            firstName: doctor.firstName || "",
            lastName: doctor.lastName || "",
            email: doctor.email || "",
            specialization: doctor.specialization || "",
            qualification: doctor.qualification || "",
            experience: doctor.experience?.toString() || "",
            contactNumber: doctor.contactNumber || "",
            channelFee: doctor.channelFee?.toString() || "",
            addDigitalTextPrescription: doctor.addDigitalTextPrescription ?? true,
            addManualPrescription: doctor.addManualPrescription ?? true,
            hospitalBranchId: doctor.hospitalBranchId || "",
            isActive: doctor.isActive ?? true,
        };
        setSelectedDoctor(mappedDoctor);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!selectedDoctor) return;
        try {
            const response = await deleteDoctor(selectedDoctor.id);
            if (response.success) {
                setDoctorData((prev) => prev.filter((d) => d.id !== selectedDoctor.id));
                toast.success("Doctor deleted successfully.");
            } else {
                toast.error(response.message || "Failed to delete doctor.");
            }
        } catch (error: unknown) {
            if (error instanceof Error) {
                toast.error(error.message || "Failed to delete doctor.");
            } else {
                toast.error("Failed to delete doctor.");
            }
        } finally {
            setDeleteModalOpen(false);
            setSelectedDoctor(null);
        }
    };

    const handleToggleActive = async (propertyId: string) => {
        try {
            const updatedDoctor = await toggleDoctorStatus(propertyId);
            setDoctorData((prev) =>
                prev.map((d) => (d.propertyId === propertyId ? { ...d, isActive: updatedDoctor.data.isActive } : d))
            );
            toast.success("Doctor status updated.");
        } catch (error: unknown) {
            if (error instanceof Error) {
                toast.error(error.message || "Failed to toggle doctor status.");
            } else {
                toast.error("Failed to toggle doctor status.");
            }
        }
    };

    const filteredDoctors = doctorData.filter((doctor) => {
        if (typeof doctor.id !== "string") return false;
        return doctor.id.toLowerCase().includes(searchID.toLowerCase());
    });

    return (
        <div className="p-2 border bg-white rounded-sm relative">
            <NewDoctorModel
                isOpen={addModalOpen}
                onClose={() => setAddModalOpen(false)}
                onAdd={handleAddDoctor}
                onRefresh={fetchDoctors}
            />
            <UpdateDoctorModal
                isOpen={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                onUpdate={handleUpdateDoctor}
                selectedDoctor={selectedDoctor}
                propertyId={selectedDoctor?.hospitalBranchId || ""}
                onRefresh={fetchDoctors}
            />
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDeleteConfirm}
            />
            <DoctorDetailsModel
                open={detailsModalOpen}
                onClose={() => setDetailsModalOpen(false)}
                data={selectedDoctorModel}
            />

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 mb-4">
                <h2 className="text-[20px] font-semibold w-full md:w-auto text-center md:text-left">
                    Doctor Management
                </h2>

                <div className="flex justify-center w-full md:w-auto">
                    <input
                        type="text"
                        placeholder="Search By ID"
                        className="border text-[12px] border-gray-300 rounded-lg px-3 py-2 w-80"
                        value={searchID}
                        onChange={(e) => setSearchID(e.target.value)}
                    />
                </div>

                <div className="flex gap-2 w-full md:w-auto justify-center md:justify-end">
                    <button
                        onClick={() => setAddModalOpen(true)}
                        className="bg-secondary text-[14px] text-white px-3.5 py-2.5 rounded-sm flex items-center gap-1"
                    >
                        <span className="material-symbols-outlined text-[16px]">add</span>
                        Add New
                    </button>
                </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
                <table className="min-w-full text-[13px] table-auto border bg-white">
                    <thead className="bg-white">
                    <tr className="text-left">
                        {[
                            "SLMC Number",
                            "First Name",
                            "Last Name",
                            "Email",
                            "Contact",
                            "Active",
                            "Created Date",
                            "Actions",
                        ].map((heading, index) => (
                            <th key={index} className="px-2 py-2 whitespace-nowrap font-medium text-[14px]">
                                {heading}
                            </th>
                        ))}
                    </tr>
                    </thead>
                    <tbody>
                    {filteredDoctors.map((doctor, index) => (
                        <tr key={index} className={`border-t ${!doctor.isActive ? "bg-gray-100 text-gray-400" : ""}`}>
                            <td className="px-2 py-2 whitespace-nowrap">{doctor.slmcNumber || "-"}</td>
                            <td className="px-2 py-2 whitespace-nowrap">{doctor.firstName}</td>
                            <td className="px-2 py-2 whitespace-nowrap">{doctor.lastName}</td>
                            <td className="px-2 py-2 whitespace-nowrap">{doctor.email}</td>
                            <td className="px-2 py-2 whitespace-nowrap">{doctor.contactNumber || "-"}</td>
                            <td className="px-2 py-2 whitespace-nowrap">
                                <Switch checked={doctor.isActive} onChange={() => handleToggleActive(doctor.propertyId)} color="success" />
                            </td>
                            <td className="px-2 py-2 whitespace-nowrap">{new Date(doctor.createdAt).toLocaleDateString()}</td>
                            <td className="px-2 py-2 whitespace-nowrap flex items-center gap-2 mt-3">
                  <span
                      className={`material-symbols-outlined text-[16px] cursor-pointer ${
                          !doctor.isActive ? "opacity-30 pointer-events-none" : ""
                      }`}
                      onClick={() => handleViewDoctor(doctor)}
                  >
                    visibility
                  </span>
                                <span
                                    className={`material-symbols-outlined text-[16px] cursor-pointer ${
                                        !doctor.isActive ? "opacity-30 pointer-events-none" : ""
                                    }`}
                                    onClick={() => handleEditClick(doctor)}
                                >
                    edit
                  </span>
                                <span
                                    className={`material-symbols-outlined text-red-500 text-[16px] cursor-pointer ${
                                        !doctor.isActive ? "opacity-30 pointer-events-none" : ""
                                    }`}
                                    onClick={() => handleDeleteClick(doctor)}
                                >
                    delete
                  </span>
                            </td>
                        </tr>
                    ))}
                    {!isLoading && filteredDoctors.length === 0 && (
                        <tr>
                            <td colSpan={8} className="text-center text-gray-500 py-4">
                                No doctors found.
                            </td>
                        </tr>
                    )}
                    {isLoading && (
                        <tr>
                            <td colSpan={8} className="text-center text-gray-400 py-4">
                                Loading doctors...
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
