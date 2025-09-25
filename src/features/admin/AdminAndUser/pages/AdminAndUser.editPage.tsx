import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getAdmin } from "../services/AdminAndUser.service";
import type { Admin } from "../types/AdminAndUser.types";

export default function EditPage() {
    const { id } = useParams();
    const [userName, setUserName] = useState("");
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("");
    const [createdAt, setCreatedAt] = useState("");
    const [updatedAt, setUpdatedAt] = useState("");
    const [lastLogin, setLastLogin] = useState("");
    const [isActive, setIsActive] = useState(false);
    const [isSuperuser, setIsSuperuser] = useState(false);
    const [isVerified, setIsVerified] = useState(false);

    useEffect(() => {
        if (id) {
            getAdmin(id).then((res: { data: Admin }) => {
                setUserName(res.data.username);
                setEmail(res.data.email);
                setRole(res.data.role);
                setCreatedAt(res.data.created_at);
                setUpdatedAt(res.data.updated_at);
                setLastLogin(res.data.last_login || "");
                setIsActive(res.data.is_active);
                setIsSuperuser(res.data.is_superuser);
                setIsVerified(res.data.is_verified);
            }).catch((error) => {
                console.error("Error fetching admin data:", error);
                // Handle error appropriately, e.g., show a notification or redirect
            });
        }
    }, [id]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log("Form submitted with:", { userName, email, role, createdAt, updatedAt, lastLogin, isActive, isSuperuser, isVerified });
    };





    return (
        <div>
            <div className="space-y-6">
                <p>
                    <span className="mr-2 text-2xl font-semibold text-gray-900">Admin</span>{' '}
                    <span className="">Edit admin</span>
                </p>
                <div className="p-6 bg-white"><form onSubmit={handleSubmit} className="mt-6 space-y-6">
                    <div>
                        <label htmlFor="username" className="block text-sm font-medium text-gray-700">
                            Username
                        </label>
                        <input
                            type="text"
                            id="username"
                            value={userName}
                            onChange={(e) => setUserName(e.target.value)}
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
                        </select>
                    </div>
                    <div>
                        <label htmlFor="createdAt" className="block text-sm font-medium text-gray-700">
                            Created At
                        </label>
                        <input
                            type="text"
                            id="createdAt"
                            value={createdAt}
                            onChange={(e) => setCreatedAt(e.target.value)}
                            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="updatedAt" className="block text-sm font-medium text-gray-700">
                            Updated At
                        </label>
                        <input
                            type="text"
                            id="updatedAt"
                            value={updatedAt}
                            onChange={(e) => setUpdatedAt(e.target.value)}
                            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="lastLogin" className="block text-sm font-medium text-gray-700">
                            Last Login
                        </label>
                        <input
                            type="text"
                            id="lastLogin"
                            value={lastLogin}
                            onChange={(e) => setLastLogin(e.target.value)}
                            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        />
                    </div>
                    <div className="flex items-center">
                        <input
                            type="checkbox"
                            id="isActive"
                            checked={isActive}
                            onChange={(e) => setIsActive(e.target.checked)}
                            className="mr-2"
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
                            className="mr-2"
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
                            className="mr-2"
                        />
                        <label htmlFor="isVerified" className="text-sm font-medium text-gray-700">
                            Is Verified
                        </label>
                    </div>

                    <div>
                        <Link to="/_admin_/community/admin-&-user" className="px-4 py-2 font-medium text-black transition-colors bg-gray-200 rounded-md hover:bg-gray-900 hover:text-white mr-7">
                            Back
                        </Link>
                        <button
                            type="submit"
                            className="px-4 py-2 font-medium text-white transition-colors bg-green-600 rounded-md hover:bg-green-700"
                        >
                            Save
                        </button>
                    </div>
                </form>
                </div>

            </div>
        </div>
    );
}