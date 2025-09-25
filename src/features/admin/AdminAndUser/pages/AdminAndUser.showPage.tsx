import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAdmin } from "../services/AdminAndUser.service";
import type { Admin } from "../types/AdminAndUser.types";

export default function ShowPage() {
    const { id } = useParams();
    const [admin, setAdmin] = useState<Admin | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (id) {
            setLoading(true);
            setError("");

            getAdmin(id)
                .then(res => {
                    setAdmin(res.data);
                    setLoading(false);
                })
                .catch(error => {
                    setError(error.message || 'Failed to fetch admin');
                    setLoading(false);
                });
        }
    }, [id]);


    return (
        <div>
            <div className="p-6 bg-white">
                <div className="mb-6">
                    <h1 className="mb-2 text-2xl font-bold text-gray-900">Admin Details</h1>
                    <p className="text-gray-600">View admin user information</p>
                    <div className="flex items-center justify-between mt-6">
                        <Link to="/_admin_/community/admin-&-user" className="px-4 py-2 font-medium text-white transition-colors bg-blue-600 rounded-md hover:bg-blue-700">
                            Back to Admin List
                        </Link>
                        {admin && (
                            <Link to={`/_admin_/community/admin-&-user/edit/${admin.id}`} className="px-4 py-2 font-medium text-white transition-colors bg-green-600 rounded-md hover:bg-green-700">
                                Edit Admin
                            </Link>
                        )}
                    </div>
                </div>

                {loading && (
                    <div className="flex items-center justify-center p-8">
                        <div className="text-gray-500">Loading admin details...</div>
                    </div>
                )}

                {error && (
                    <div className="p-4 border border-red-200 rounded-md bg-red-50">
                        <p className="text-red-600">Error: {error}</p>
                    </div>
                )}

                {!loading && !error && admin && (
                    <div className="p-6 rounded-lg bg-gray-50">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="space-y-4">
                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Username</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">{admin.username}</p>
                                </div>

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Email</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">{admin.email}</p>
                                </div>

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Role</label>
                                    <p className="p-3 text-lg text-gray-900 capitalize bg-white border rounded-md">{admin.role}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Status</label>
                                    <div className="flex flex-wrap gap-2">
                                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium ${admin.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                                            }`}>
                                            {admin.is_active ? 'Active' : 'Inactive'}
                                        </span>

                                        {admin.is_superuser && (
                                            <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-red-800 bg-red-100 rounded-full">
                                                Superuser
                                            </span>
                                        )}

                                        {admin.is_verified && (
                                            <span className="inline-flex items-center px-3 py-1 text-sm font-medium text-blue-800 bg-blue-100 rounded-full">
                                                Verified
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Created At</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">
                                        {new Date(admin.created_at).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </p>
                                </div>

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Last Updated</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">
                                        {new Date(admin.updated_at).toLocaleDateString('en-US', {
                                            year: 'numeric',
                                            month: 'long',
                                            day: 'numeric',
                                            hour: '2-digit',
                                            minute: '2-digit'
                                        })}
                                    </p>
                                </div>

                                {admin.last_login && (
                                    <div>
                                        <label className="block mb-1 text-sm font-medium text-gray-700">Last Login</label>
                                        <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">
                                            {new Date(admin.last_login).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'long',
                                                day: 'numeric',
                                                hour: '2-digit',
                                                minute: '2-digit'
                                            })}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}