import { useEffect, useState } from "react";
import UpdateAdminModal from "./UpdateAdminModal.tsx";
// import DeleteConfirmationModal from "./DeleteConfirmationModal.tsx";
import AdminDetailsModel from "./AdminDetailsModel.tsx";
import Switch from "@mui/material/Switch";
import toast from "react-hot-toast";
import NewAdminModel from "./NewAdminModel.tsx";

import {
    getAllAdmins,
    // deleteAdmin, // Uncomment if implemented
    toggleAdminStatus,
    type Admin,
    type AdminResponse,
    type SingleAdminResponse,
} from "../../services/adminService";

export default function AdminManagement() {
    const [admins, setAdmins] = useState<Admin[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [addModalOpen, setAddModalOpen] = useState(false);
    const [editModalOpen, setEditModalOpen] = useState(false);
    // const [deleteModalOpen, setDeleteModalOpen] = useState(false);
    const [detailsModalOpen, setDetailsModalOpen] = useState(false);
    const [selectedAdmin, setSelectedAdmin] = useState<Admin | null>(null);
    const [searchEmail, setSearchEmail] = useState("");

    useEffect(() => {
        fetchAdmins();
    }, []);

    const fetchAdmins = async () => {
        setIsLoading(true);
        try {
            const res: AdminResponse = await getAllAdmins();
            if (res.success) {
                setAdmins(res.data);
            } else {
                toast.error("Failed to load admins");
            }
        } catch (error) {
            toast.error("Error loading admins");
            console.error(error);
        } finally {
            setIsLoading(false);
        }
    };

    // const handleEditClick = (admin: Admin) => {
    //     setSelectedAdmin(admin);
    //     setEditModalOpen(true);
    // };

    const handleUpdate = (updatedAdmin: Admin) => {
        setAdmins((prev) =>
            prev.map((a) => (a._id === updatedAdmin._id ? updatedAdmin : a))
        );
        setEditModalOpen(false);
    };

    const handleView = (admin: Admin) => {
        setSelectedAdmin(admin);
        setDetailsModalOpen(true);
    };

    // const handleDeleteClick = (admin: Admin) => {
    //     setSelectedAdmin(admin);
    //     setDeleteModalOpen(true);
    // };

    // Uncomment and implement if delete API exists
    /*
    const handleDeleteConfirm = async () => {
        if (!selectedAdmin?._id) return;
        try {
            const res: SingleAdminResponse = await deleteAdmin(selectedAdmin._id);
            if (res.success) {
                toast.success(res.message || "Admin deleted successfully");
                fetchAdmins();
            } else {
                toast.error(res.message || "Failed to delete admin");
            }
        } catch (error: any) {
            toast.error(error.message || "Error deleting admin");
        } finally {
            setDeleteModalOpen(false);
            setSelectedAdmin(null);
        }
    };
    */

    const handleToggleActive = async (_id: string) => {
        try {
            const res: SingleAdminResponse = await toggleAdminStatus(_id);
            if (res.success) {
                toast.success(res.message || "Status updated");
                await fetchAdmins(); // Reload admins after toggling status
            } else {
                toast.error(res.message || "Status update failed");
            }
        } catch {
            toast.error("Error toggling status");
        }
    };

    const filteredAdmins = admins.filter((a) =>
        (a.email ?? "").toLowerCase().includes(searchEmail.toLowerCase())
    );

    return (
        <div className="p-2 border bg-white rounded-sm relative">
            {/* Modals */}
            <NewAdminModel
                isOpen={addModalOpen}
                onClose={() => setAddModalOpen(false)}
                onRefresh={fetchAdmins}
            />
            <UpdateAdminModal
                isOpen={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                onUpdate={handleUpdate}
                selectedAdmin={selectedAdmin}
            />
            {/*<DeleteConfirmationModal*/}
            {/*    isOpen={deleteModalOpen}*/}
            {/*    onClose={() => setDeleteModalOpen(false)}*/}
            {/*    // onConfirm={handleDeleteConfirm} // Uncomment if implemented*/}
            {/*/>*/}
            <AdminDetailsModel
                open={detailsModalOpen}
                onClose={() => setDetailsModalOpen(false)}
                data={selectedAdmin}
            />

            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-center gap-2 mb-4">
                <h2 className="text-[20px] font-semibold w-full md:w-auto text-center md:text-left">
                    Admin Management
                </h2>

                <div className="flex justify-center w-full md:w-auto">
                    <input
                        type="text"
                        placeholder="Search by Email"
                        className="border text-[12px] border-gray-300 rounded-lg px-3 py-2 w-80"
                        value={searchEmail}
                        onChange={(e) => setSearchEmail(e.target.value)}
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
                        {["First Name", "Last Name", "Email", "Active", "Actions"].map(
                            (heading, index) => (
                                <th
                                    key={index}
                                    className="px-2 py-2 whitespace-nowrap font-medium text-[14px]"
                                >
                                    {heading}
                                </th>
                            )
                        )}
                    </tr>
                    </thead>
                    <tbody>
                    {filteredAdmins.map((admin) => (
                        <tr
                            key={admin._id}
                            className={`border-t ${
                                !admin.activeStatus ? "bg-gray-100 text-gray-400" : ""
                            }`}
                        >
                            <td className="px-2 py-2 whitespace-nowrap">{admin.firstName}</td>
                            <td className="px-2 py-2 whitespace-nowrap">{admin.lastName}</td>
                            <td className="px-2 py-2 whitespace-nowrap">{admin.userEmail}</td>
                            <td className="px-2 py-2 whitespace-nowrap">
                                <Switch
                                    checked={admin.activeStatus}
                                    onChange={() => handleToggleActive(admin._id)}
                                    color="success"
                                />
                            </td>
                            <td className="px-2 py-2 whitespace-nowrap flex items-center gap-2 mt-3">
                                    <span
                                        className={`material-symbols-outlined text-[16px] cursor-pointer ${
                                            !admin.activeStatus ? "opacity-30 pointer-events-none" : ""
                                        }`}
                                        onClick={() => handleView(admin)}
                                    >
                                        visibility
                                    </span>
                                {/* Uncomment if edit/delete actions are implemented */}
                                {/*
                                    <span
                                        className={`material-symbols-outlined text-[16px] cursor-pointer ${
                                            !admin.activeStatus ? "opacity-30 pointer-events-none" : ""
                                        }`}
                                        onClick={() => handleEditClick(admin)}
                                    >
                                        edit
                                    </span>
                                    <span
                                        className={`material-symbols-outlined text-red-500 text-[16px] cursor-pointer ${
                                            !admin.activeStatus ? "opacity-30 pointer-events-none" : ""
                                        }`}
                                        onClick={() => handleDeleteClick(admin)}
                                    >
                                        delete
                                    </span>
                                    */}
                            </td>
                        </tr>
                    ))}

                    {!isLoading && filteredAdmins.length === 0 && (
                        <tr>
                            <td colSpan={5} className="text-center text-gray-500 py-4">
                                No admins found.
                            </td>
                        </tr>
                    )}

                    {isLoading && (
                        <tr>
                            <td colSpan={5} className="text-center text-gray-400 py-4">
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
