import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTemplate } from "../services/Template.service";
import type { Template } from "../types/Template.types";

export default function ShowPage() {
    const { id } = useParams();
    const [template, setTemplate] = useState<Template | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (id) {
            setLoading(true);
            setError("");

            getTemplate(id)
                .then(res => {
                    setTemplate(res.data);
                    setLoading(false);
                })
                .catch(error => {
                    setError(error.message || 'Failed to fetch template');
                    setLoading(false);
                });
        }
    }, [id]);


    return (
        <div>
            <div className="p-6 bg-white">
                <div className="mb-6">
                    <h1 className="mb-2 text-2xl font-bold text-gray-900">Template Details</h1>
                    <p className="text-gray-600">View template user information</p>
                    <div className="flex items-center justify-between mt-6">
                        <Link to="/template/community/template-&-user" className="px-4 py-2 font-medium text-white transition-colors bg-blue-600 rounded-md hover:bg-blue-700">
                            Back to Template List
                        </Link>
                        {template && (
                            <Link to={`/template/community/template-&-user/edit/${template.id}`} className="px-4 py-2 font-medium text-white transition-colors bg-green-600 rounded-md hover:bg-green-700">
                                Edit Template
                            </Link>
                        )}
                    </div>
                </div>

                {loading && (
                    <div className="flex items-center justify-center p-8">
                        <div className="text-gray-500">Loading template details...</div>
                    </div>
                )}

                {error && (
                    <div className="p-4 border border-red-200 rounded-md bg-red-50">
                        <p className="text-red-600">Error: {error}</p>
                    </div>
                )}

                {!loading && !error && template && (
                    <div className="p-6 rounded-lg bg-gray-50">
                        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
                            <div className="space-y-4">
                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Name</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">{template.name}</p>
                                </div>

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Subject</label>
                                    <p className="p-3 text-lg text-gray-900 bg-white border rounded-md">{template.subject}</p>
                                </div>

                                <div>
                                    <label className="block mb-1 text-sm font-medium text-gray-700">Template</label>
                                    <p className="p-3 text-lg text-gray-900 capitalize bg-white border rounded-md">{template.template}</p>
                                </div>
                            </div>

                            
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}