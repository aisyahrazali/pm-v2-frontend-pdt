import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { getCommunity, updateCommunity } from "../services/Community.service";
import type { Community } from "../types/Community.types";

export default function EditPage() {
    const { id } = useParams();
    const navigate = useNavigate();
    const [community, setCommunity] = useState<Community | null>(null);
    const [name, setName] = useState("");
    const [country, setCountry] = useState("");
    const [timezone, setTimezone] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [saving, setSaving] = useState(false);

    useEffect(() => {
        if (id) {
            setLoading(true);
            setError("");

            getCommunity(id)
                .then(res => {
                    setCommunity(res.data);
                    setName(res.data.name);
                    setCountry(res.data.country_id);
                    setTimezone(res.data.timezone_id);
                    setLoading(false);
                })
                .catch(error => {
                    setError(error.message || 'Failed to fetch community');
                    setLoading(false);
                });
        }
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!id || !community) return;

        setSaving(true);
        setError("");

        try {
            const updateData = {
                name,
                country_id: country,
                timezone_id: timezone,
            };

            await updateCommunity(id, updateData);
            navigate(`/_admin_/community/show/${id}`);
        } catch (error: unknown) {
            setError(error instanceof Error ? error.message : 'Failed to update community');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <div className="p-6 bg-white">
                <div className="flex items-center justify-center p-8">
                    <div className="text-gray-500">Loading community details...</div>
                </div>
            </div>
        );
    }

    if (error && !community) {
        return (
            <div className="p-6 bg-white">
                <div className="p-4 border border-red-200 rounded-md bg-red-50">
                    <p className="text-red-600">Error: {error}</p>
                </div>
                <div className="mt-4">
                    <Link to="/_admin_/community" className="px-4 py-2 font-medium text-white transition-colors bg-blue-600 rounded-md hover:bg-blue-700">
                        Back to Community List
                    </Link>
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="p-6 bg-white">
                <div className="mb-6">
                    <h1 className="mb-2 text-2xl font-bold text-gray-900">Edit Community</h1>
                    <p className="text-gray-600">Update community information</p>
                </div>

                {error && (
                    <div className="p-4 mb-4 border border-red-200 rounded-md bg-red-50">
                        <p className="text-red-600">Error: {error}</p>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block mb-1 text-sm font-medium text-gray-700">
                            Community Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="country" className="block mb-1 text-sm font-medium text-gray-700">
                            Country ID
                        </label>
                        <input
                            type="text"
                            id="country"
                            value={country}
                            onChange={(e) => setCountry(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div>
                        <label htmlFor="timezone" className="block mb-1 text-sm font-medium text-gray-700">
                            Timezone ID
                        </label>
                        <input
                            type="text"
                            id="timezone"
                            value={timezone}
                            onChange={(e) => setTimezone(e.target.value)}
                            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                            required
                        />
                    </div>

                    <div className="flex items-center justify-between pt-6">
                        <div className="space-x-3">
                            <Link
                                to="/_admin_/community"
                                className="px-4 py-2 font-medium text-gray-800 transition-colors bg-gray-200 rounded-md hover:bg-gray-300"
                            >
                                Back to List
                            </Link>
                            {community && (
                                <Link
                                    to={`/_admin_/community/show/${community.id}`}
                                    className="px-4 py-2 font-medium text-white transition-colors bg-blue-600 rounded-md hover:bg-blue-700"
                                >
                                    View Details
                                </Link>
                            )}
                        </div>

                        <button
                            type="submit"
                            disabled={saving}
                            className="px-6 py-2 font-medium text-white transition-colors bg-green-600 rounded-md hover:bg-green-700 disabled:bg-green-400"
                        >
                            {saving ? 'Saving...' : 'Save Changes'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}