import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getCommunity } from "../services/Community.service";
import type { Community } from "../types/Community.types";

export default function ShowPage() {
    const { id } = useParams();
    const [community, setCommunity] = useState<Community | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (id) {
            setLoading(true);
            setError("");

            getCommunity(id)
                .then(res => {
                    setCommunity(res.data);
                    setLoading(false);
                })
                .catch(error => {
                    setError(error.message || 'Failed to fetch community');
                    setLoading(false);
                });
        }
    }, [id]);

    return (
        <div>
            <div className="p-6 bg-white">
                <div className="mb-6">
                    <h1 className="mb-2 text-2xl font-bold text-gray-900">Community Details</h1>
                    <p className="text-gray-600">View community information</p>
                    <div className="flex items-center justify-between mt-6">
                        <Link to="/_admin_/community" className="px-4 py-2 font-medium text-white transition-colors bg-blue-600 rounded-md hover:bg-blue-700">
                            Back to Community List
                        </Link>
                        {community && (
                            <Link to={`/_admin_/community/edit/${community.id}`} className="px-4 py-2 font-medium text-white transition-colors bg-green-600 rounded-md hover:bg-green-700">
                                Edit Community
                            </Link>
                        )}
                    </div>
                </div>

                {loading && (
                    <div className="flex items-center justify-center p-8">
                        <div className="text-gray-500">Loading community details...</div>
                    </div>
                )}

                {error && (
                    <div className="p-4 border border-red-200 rounded-md bg-red-50">
                        <p className="text-red-600">Error: {error}</p>
                    </div>
                )}

                {!loading && !error && community && (
                    <div className="p-6 rounded-lg bg-gray-50">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="space-y-4">
                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Community ID</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">{community.id}</p>
                                </div>

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Community Name</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">{community.name}</p>
                                </div>
                            </div>

                            <div className="space-y-4">
                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Country ID</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">{community.country_id}</p>
                                </div>

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Timezone ID</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">{community.timezone_id}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}