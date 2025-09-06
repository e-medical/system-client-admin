import { useEffect, useState } from "react";
import NewPharmacyModel from "./NewPharmacyModel";
import UpdatePharmacyModal from "./UpdatePharmacyModal";
import DeleteConfirmationModal from "./DeleteConfirmationModal";
import PharmacyDetailsModel from "./PharmacyDetailsModel";
import Switch from "@mui/material/Switch";
import toast from "react-hot-toast";
import {
    getAllPharmacists,
    togglePharmacistStatus,
    deletePharmacist,
    type Pharmacist,
} from "../../services/pharmacistService";

export default function PharmacyManagement() {
    const [pharmacists, setPharmacists] = useState<Pharmacist[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [addModalOpen, setAddModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [detailsModalOpen, setDetailsModalOpen] = useState(false);
    const [selected, setSelected] = useState<Pharmacist | null>(null);
    const [searchID, setSearchID] = useState("");

    useEffect(() => {
        fetchPharmacists();
    }, []);

    const fetchPharmacists = async () => {
        setIsLoading(true);
        try {
            const res = await getAllPharmacists();
            if (res.success) {
                setPharmacists(res.data);
            } else {
                toast.error("Failed to load pharmacists");
            }
        } catch {
            toast.error("Error loading pharmacists");
        } finally {
            setIsLoading(false);
        }
    };

    const handleEditClick = (p: Pharmacist) => {
        setSelected(p);
        setEditModalOpen(true);
    };

    const handleUpdate = (u: Pharmacist) => {
        setPharmacists((prev) => prev.map((p) => (p._id === u._id ? u : p)));
        setEditModalOpen(false);
    };

    const handleView = (p: Pharmacist) => {
        setSelected(p);
        setDetailsModalOpen(true);
    };

    const handleDeleteClick = (p: Pharmacist) => {
        setSelected(p);
        setDeleteModalOpen(true);
    };

    const handleDeleteConfirm = async () => {
        if (!selected?._id) return;
        try {
            const res = await deletePharmacist(selected._id);
            if (res.success) {
                toast.success(res.message || "Pharmacist deleted successfully");
                fetchPharmacists();
            } else {
                toast.error(res.message || "Failed to delete pharmacist");
            }
        }catch (error: unknown) {
            if (error instanceof Error) {
                toast.error(error.message);
            } else {
                toast.error("Error deleting pharmacist");
            }
        } finally {
            setDeleteModalOpen(false);
            setSelected(null);
        }
    };

    const handleToggleActive = async (_id: string) => {
        try {
            const res = await togglePharmacistStatus(_id);
            if (res.success) {
                setPharmacists((prev) =>
                    prev.map((p) => (p._id === _id ? { ...p, isActive: !p.isActive } : p))
                );
                toast.success(res.message || "Operation successful");
            } else {
                toast.error(res.message || "Status update failed");
            }
        } catch {
            toast.error("Error toggling status");
        }
    };

    const filtered = pharmacists.filter((p) =>
        (p.id ?? "").toLowerCase().includes(searchID.toLowerCase())
    );

    return (
        <div className="p-2 border bg-white rounded-sm relative">
            <NewPharmacyModel
                isOpen={addModalOpen}
                onClose={() => setAddModalOpen(false)}
                onRefresh={fetchPharmacists}
            />
            <UpdatePharmacyModal
                isOpen={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                onUpdate={handleUpdate}
                selectedPharmacist={selected}
            />
            <DeleteConfirmationModal
                isOpen={deleteModalOpen}
                onClose={() => setDeleteModalOpen(false)}
                onConfirm={handleDeleteConfirm}
            />
            <PharmacyDetailsModel
                open={detailsModalOpen}
                onClose={() => setDetailsModalOpen(false)}
                data={selected}
            />

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 mb-4">
                <h2 className="text-[20px] font-semibold w-full md:w-auto text-center md:text-left">
                    Pharmacy Management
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
                    {filtered.map((p, i) => (
                        <tr
                            key={`${p._id}-${i}`}
                            className={`border-t ${!p.isActive ? "bg-gray-100 text-gray-400" : ""}`}
                        >
                            {/* Applying font-bold only on row data */}
                            <td className="px-2 py-2 whitespace-nowrap ">{p.firstName}</td>
                            <td className="px-2 py-2 whitespace-nowrap ">{p.lastName}</td>
                            <td className="px-2 py-2 whitespace-nowrap ">{p.email}</td>
                            <td className="px-2 py-2 whitespace-nowrap ">{p.contactNumber}</td>
                            <td className="px-2 py-2 whitespace-nowrap">
                                <Switch
                                    checked={p.isActive}
                                    onChange={() => handleToggleActive(p._id)}
                                    color="success"
                                />
                            </td>
                            <td className="px-2 py-2 whitespace-nowrap flex items-center gap-2 mt-3">
                                    <span
                                        className={`material-symbols-outlined text-[16px] cursor-pointer ${
                                            !p.isActive ? "opacity-30 pointer-events-none" : ""
                                        }`}
                                        onClick={() => handleView(p)}
                                    >
                                        visibility
                                    </span>
                                <span
                                    className={`material-symbols-outlined text-[16px] cursor-pointer ${
                                        !p.isActive ? "opacity-30 pointer-events-none" : ""
                                    }`}
                                    onClick={() => handleEditClick(p)}
                                >
                                        edit
                                    </span>
                                <span
                                    className={`material-symbols-outlined text-red-500 text-[16px] cursor-pointer ${
                                        !p.isActive ? "opacity-30 pointer-events-none" : ""
                                    }`}
                                    onClick={() => handleDeleteClick(p)}
                                >
                                        delete
                                    </span>
                            </td>
                        </tr>
                    ))}

                    {!isLoading && filtered.length === 0 && (
                        <tr>
                            <td colSpan={6} className="text-center text-gray-500 py-4">
                                No pharmacists found.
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
