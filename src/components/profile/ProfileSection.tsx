import { useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import { uploadUserAvatar } from '../../services/userService.ts';
import { useDispatch } from 'react-redux';
import type {AppDispatch} from '../../store/store';
import { triggerUserReload } from '../../store/userSlice';

interface ProfileSectionProps {
    avatarUrl: string;
    userId: string;
    onReload: () => void;
}

export default function ProfileSection({ avatarUrl, userId, onReload }: ProfileSectionProps) {
    const [isOpen, setIsOpen] = useState(false);
    const [formData, setFormData] = useState({ photo: avatarUrl });
    const [selectedFile, setSelectedFile] = useState<File | null>(null);
    const [uploading, setUploading] = useState(false);
    const dispatch = useDispatch<AppDispatch>();

    useEffect(() => {
        setFormData({ photo: avatarUrl });
    }, [avatarUrl]);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            if (file.size > 5 * 1024 * 1024) {
                toast.error('Image size must not exceed 5MB.');
                return;
            }
            if (!file.type.startsWith('image/')) {
                toast.error('Please select a valid image file.');
                return;
            }

            setSelectedFile(file);
            const reader = new FileReader();
            reader.onloadend = () => {
                if (typeof reader.result === 'string') {
                    setFormData({ photo: reader.result });
                }
            };
            reader.onerror = () => {
                toast.error('Failed to read the image file.');
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = async () => {
        if (!selectedFile) {
            toast.error('No file selected for upload.');
            return;
        }

        setUploading(true);
        try {
            await uploadUserAvatar(userId, selectedFile);
            toast.success('Profile photo updated successfully.');
            setIsOpen(false);
            dispatch(triggerUserReload()); // ✅ Trigger Redux reload
            onReload(); // Optional: still calls local reload if needed
        } catch (error) {
            console.error('Failed to upload avatar:', error);
            toast.error('Failed to update profile photo.');
        } finally {
            setUploading(false);
        }
    };

    return (
        <div>
            <div className="flex items-center justify-between border-b pb-10">
                <div className="flex items-center gap-4">
                    <img
                        src={formData.photo }
                        alt="Profile"
                        className="w-20 h-20 rounded-full object-cover"
                        // onError={(e) => {
                        //     // e.currentTarget.src = 'https://via.placeholder.com/80';
                        // }}
                    />
                </div>
                <div className="flex gap-2">
                    <button
                        className="p-2 rounded-full hover:bg-gray-200"
                        onClick={() => setIsOpen(true)}
                        aria-label="Edit profile photo"
                    >
                        <span className="material-symbols-outlined text-lg">edit</span>
                    </button>
                </div>
            </div>

            {isOpen && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
                    <div className="bg-white rounded-lg p-6 w-full max-w-md relative shadow-lg">
                        <h1 className="text-lg mb-4">Edit Profile Photo</h1>
                        <div className="flex flex-col items-center bg-gray-100 gap-4 mb-4">
                            <div className="relative w-24 h-24 m-1">
                                <img
                                    src={formData.photo || 'https://via.placeholder.com/80'}
                                    alt="Preview"
                                    className="w-24 h-24 rounded-full object-cover border-2 border-gray-500 border-solid shadow-lg"
                                    onError={(e) => {
                                        e.currentTarget.src = 'https://via.placeholder.com/80';
                                    }}
                                />
                                <label
                                    htmlFor="profile-photo"
                                    className="absolute bottom-0 right-0 cursor-pointer"
                                    title="Change Photo"
                                >
                                    <span className="material-symbols-outlined text-lg">add_a_photo</span>
                                    <input
                                        id="profile-photo"
                                        type="file"
                                        accept="image/*"
                                        onChange={handleFileChange}
                                        className="hidden"
                                        aria-label="Upload profile photo"
                                    />
                                </label>
                            </div>
                        </div>

                        <div className="flex justify-end gap-2 mt-6">
                            <button
                                className="px-4 py-2 text-sm bg-gray-200 rounded hover:bg-gray-300"
                                onClick={() => setIsOpen(false)}
                                disabled={uploading}
                            >
                                Cancel
                            </button>
                            <button
                                className={`px-4 py-2 text-sm text-white rounded ${
                                    uploading ? 'bg-gray-400 cursor-not-allowed' : 'bg-teal-500 hover:bg-teal-700'
                                }`}
                                onClick={handleSave}
                                disabled={uploading}
                            >
                                {uploading ? 'Uploading...' : 'Save'}
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
}
