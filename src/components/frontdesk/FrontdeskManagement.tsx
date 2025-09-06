import { useEffect, useState } from "react";
import UpdateFrontdeskModal from "./UpdateFrontdeskModal";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import FrontdeskDetailsModel from "./FrontdeskDetailsModel";
import NewFrontdeskModel from "./NewFrontdeskModel";
import Switch from "@mui/material/Switch";
import toast from "react-hot-toast";

import {
    getAllFrontDeskOfficers,
    deleteFrontDeskOfficer,
    toggleFrontDeskOfficerStatus,
    type FrontDeskOfficer,
    type FrontDeskOfficerResponse,
    type SingleFrontDeskOfficerResponse,
} from "../../services/frontDeskOfficerService";

export default function FrontdeskManagement() {
    const [frontDeskOfficers, setFrontDeskOfficers] = useState<FrontDeskOfficer[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [addModalOpen, setAddModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [detailsModalOpen, setDetailsModalOpen] = useState(false);
    const [selectedOfficer, setSelectedOfficer] = useState<FrontDeskOfficer | null>(null);
    const [searchID, setSearchID] = useState("");

    useEffect(() => {
        fetchFrontDeskOfficers();
    }, []);

    const fetchFrontDeskOfficers = async () => {
        setIsLoading(true);
        try {
            const res: FrontDeskOfficerResponse = await getAllFrontDeskOfficers();
            if (res.success) {
                setFrontDeskOfficers(res.data);
            } else {
                toast.error("Failed to load front desk officers");
            }
        } catch (error) {
            toast.error("Error loading front desk officers");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleEditClick = (officer: FrontDeskOfficer) => {
        setSelectedOfficer(officer);
        setEditModalOpen(true);
    };

    const handleUpdate = (updatedOfficer: FrontDeskOfficer) => {
        setFrontDeskOfficers((prev) =>
            prev.map((o) => (o._id === updatedOfficer._id ? updatedOfficer : o))
        );
        setEditModalOpen(false);
    };

    const handleView = (officer: FrontDeskOfficer) => {
        setSelectedOfficer(officer);
        setDetailsModalOpen(true);
    };

    const handleDeleteClick = (officer: FrontDeskOfficer) => {
        setSelectedOfficer(officer);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!selectedOfficer?._id) return;
        try {
            const res: SingleFrontDeskOfficerResponse = await deleteFrontDeskOfficer(selectedOfficer._id);
            if (res.success) {
                toast.success(res.message || "Front desk officer deleted successfully");
                fetchFrontDeskOfficers();
            } else {
                toast.error(res.message || "Failed to delete front desk officer");
            }
        } catch (error: unknown) {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("Error deleting front desk officer");
            }
        } finally {
            setDeleteModalOpen(false);
            setSelectedOfficer(null);
        }
    };

    const handleToggleActive = async (_id: string) => {
        try {
            const res: SingleFrontDeskOfficerResponse = await toggleFrontDeskOfficerStatus(_id);
            if (res.success) {
                setFrontDeskOfficers((prev) =>
                    prev.map((o) =>
                        o._id === _id ? { ...o, isActive: !o.isActive } : o
                    )
                );
                toast.success(res.message ?? "Operation successful");
            } else {
                toast.error(res.message || "Status update failed");
            }
        } catch {
            toast.error("Error toggling status");
        }
    };

    const filtered = frontDeskOfficers.filter((o) =>
        (o._id ?? "").toLowerCase().includes(searchID.toLowerCase())
    );

    return (
        <div className="p-2 border bg-white rounded-sm relative">
            {/* Modals */}
            <NewFrontdeskModel
                isOpen={addModalOpen}
                onClose={() => setAddModalOpen(false)}
                onRefresh={fetchFrontDeskOfficers}
            />
            <UpdateFrontdeskModal
                isOpen={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                onUpdate={handleUpdate}
                selectedOfficer={selectedOfficer}
            />
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDeleteConfirm}
            />
            <FrontdeskDetailsModel
                open={detailsModalOpen}
                onClose={() => setDetailsModalOpen(false)}
                data={selectedOfficer}
            />

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 mb-4">
                <h2 className="text-[20px] font-semibold w-full md:w-auto text-center md:text-left">
                    Front Desk Officer Management
                </h2>

                <div className="flex justify-center w-full md:w-auto">
                    <input
                        type="text"
                        placeholder="Search by ID"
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
                    <tr className="text-left font-normal">
                        {["First Name", "Last Name", "Email", "Contact", "Active", "Actions"].map(
                            (h, i) => (
                                <th
                                    key={i}
                                    className="px-2 py-2 whitespace-nowrap font-medium text-[14px]"
                                >
                                    {h}
                                </th>
                            )
                        )}
                    </tr>
                    </thead>
                    <tbody>
                    {filtered.map((o, i) => (
                        <tr
                            key={`${o._id}-${i}`}
                            className={`border-t ${!o.isActive ? "bg-gray-100 text-gray-400" : ""}`}
                        >
                            <td className="px-2 py-2 whitespace-nowrap">{o.firstName}</td>
                            <td className="px-2 py-2 whitespace-nowrap">{o.lastName}</td>
                            <td className="px-2 py-2 whitespace-nowrap">{o.email}</td>
                            <td className="px-2 py-2 whitespace-nowrap">{o.contactNumber}</td>
                            <td className="px-2 py-2 whitespace-nowrap">
                                <Switch
                                    checked={o.isActive}
                                    onChange={() => handleToggleActive(o._id)}
                                    color="success"
                                />
                            </td>
                            <td className="px-2 py-2 whitespace-nowrap flex items-center gap-2 mt-3">
                  <span
                      className={`material-symbols-outlined text-[16px] cursor-pointer ${
                          !o.isActive ? "opacity-30 pointer-events-none" : ""
                      }`}
                      onClick={() => handleView(o)}
                  >
                    visibility
                  </span>
                                <span
                                    className={`material-symbols-outlined text-[16px] cursor-pointer ${
                                        !o.isActive ? "opacity-30 pointer-events-none" : ""
                                    }`}
                                    onClick={() => handleEditClick(o)}
                                >
                    edit
                  </span>
                                <span
                                    className={`material-symbols-outlined text-red-500 text-[16px] cursor-pointer ${
                                        !o.isActive ? "opacity-30 pointer-events-none" : ""
                                    }`}
                                    onClick={() => handleDeleteClick(o)}
                                >
                    delete
                  </span>
                            </td>
                        </tr>
                    ))}

                    {!isLoading && filtered.length === 0 && (
                        <tr>
                            <td colSpan={6} className="text-center text-gray-500 py-4">
                                No front desk officers found.
                            </td>
                        </tr>
                    )}

                    {isLoading && (
                        <tr>
                            <td colSpan={6} className="text-center text-gray-400 py-4">
                                Loading…
                            </td>
                        </tr>
                    )}
                    </tbody>
                </table>
            </div>
        </div>
    );
}
