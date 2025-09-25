import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { createAdmin } from "../services/AdminAndUser.service";

export default function CreatePage() {
    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [isActive, setIsActive] = useState(true);
    const [isSuperuser, setIsSuperuser] = useState(false);
    const [isVerified, setIsVerified] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setIsSubmitting(true);

        try {
            // Create FormData to handle admin creation
            const formData = new FormData();
            formData.append('username', username);
            formData.append('email', email);
            formData.append('role', role);
            formData.append('is_active', String(isActive));
            formData.append('is_superuser', String(isSuperuser));
            formData.append('is_verified', String(isVerified));

            await createAdmin(formData);
            navigate('/_admin_/community/admin-&-user');
        } catch (error) {
            console.error('Error creating admin:', error);
            // You might want to show an error message to the user
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div>
            <div className="space-y-6">
                {/* Page Title */}
                <p>
                    <span className="mr-2 text-2xl font-semibold text-gray-900">Admin</span>{' '}
                    <span className="">Add admin user</span>
                </p>
                <div className="p-6 bg-white">
                    <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                        <div>
                            <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                                Username
                            </label>
                            <input
                                type="text"
                                id="username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-700">
                                Email
                            </label>
                            <input
                                type="email"
                                id="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="role" className="block text-sm font-medium text-gray-700">
                                Role
                            </label>
                            <select
                                id="role"
                                value={role}
                                onChange={(e) => setRole(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            >
                                <option value="">Select a role</option>
                                <option value="admin">Admin</option>
                                <option value="editor">Editor</option>
                                <option value="viewer">Viewer</option>
                                <option value="superuser">Superuser</option>
                            </select>
                        </div>

                        <div className="space-y-4">
                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="isActive"
                                    checked={isActive}
                                    onChange={(e) => setIsActive(e.target.checked)}
                                    className="w-4 h-4 mr-2 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                                <label htmlFor="isActive" className="text-sm font-medium text-gray-700">
                                    Is Active
                                </label>
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="isSuperuser"
                                    checked={isSuperuser}
                                    onChange={(e) => setIsSuperuser(e.target.checked)}
                                    className="w-4 h-4 mr-2 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                                <label htmlFor="isSuperuser" className="text-sm font-medium text-gray-700">
                                    Is Superuser
                                </label>
                            </div>

                            <div className="flex items-center">
                                <input
                                    type="checkbox"
                                    id="isVerified"
                                    checked={isVerified}
                                    onChange={(e) => setIsVerified(e.target.checked)}
                                    className="w-4 h-4 mr-2 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
                                />
                                <label htmlFor="isVerified" className="text-sm font-medium text-gray-700">
                                    Is Verified
                                </label>
                            </div>
                        </div>

                        <div>
                            <Link to="/_admin_/community/admin-&-user" className="px-4 py-2 font-medium text-black transition-colors bg-gray-200 rounded-md hover:bg-gray-900 hover:text-white mr-7">
                                Back
                            </Link>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="px-4 py-2 font-medium text-white transition-colors bg-green-600 rounded-md hover:bg-green-700 disabled:bg-gray-400"
                            >
                                {isSubmitting ? 'Saving...' : 'Save'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    );
}