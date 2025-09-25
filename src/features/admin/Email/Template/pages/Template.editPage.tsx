import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getTemplate } from "../services/Template.service";
import type { Template } from "../types/Template.types";

export default function EditPage() {
    const { id } = useParams();
    const [name, setName] = useState('');
    const [subject, setSubject] = useState('');
    const [template, setTemplate] = useState('');
    const [parameters, setParameters] = useState('');

    useEffect(() => {
        if (id) {
            getTemplate(id).then((res: { data: Template }) => {
                setName(res.data.name);
                setSubject(res.data.subject);
                setTemplate(res.data.template);
                setParameters(res.data.parameters);
            }).catch((error) => {
                console.error("Error fetching template data:", error);
                // Handle error appropriately, e.g., show a notification or redirect
            });
        }
    }, [id]);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission logic here
        console.log("Form submitted with:", { name, subject, template, parameters });
    };





    return (
        <div>
            <div className="space-y-6">
                <p>
                    <span className="mr-2 text-2xl font-semibold text-gray-900">Template</span>{' '}
                    <span className="">Edit template</span>
                </p>
                <div className="p-6 bg-white"><form onSubmit={handleSubmit} className="mt-6 space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-gray-700">
                            Name
                        </label>
                        <input
                            type="text"
                            id="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="subject" className="block text-sm font-medium text-gray-700">
                            Subject
                        </label>

                        <input
                            type="text"
                            id="subject"
                            value={subject}
                            onChange={(e) => setSubject(e.target.value)}
                            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="template" className="block text-sm font-medium text-gray-700">
                            Template
                        </label>
                    </div>
                    <textarea
                        id="template"
                        value={template}
                        onChange={(e) => setTemplate(e.target.value)}
                        className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                        required
                    />
                    <div>
                        <label htmlFor="parameters" className="block text-sm font-medium text-gray-700">
                            Parameters
                        </label>
                        <input
                            type="text"
                            id="parameters"
                            value={parameters}
                            onChange={(e) => setParameters(e.target.value)}
                            className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                            required
                        />
                    </div>
                    <div>
                        <Link to="/template/community/template-&-user" className="px-4 py-2 font-medium text-black transition-colors bg-gray-200 rounded-md hover:bg-gray-900 hover:text-white mr-7">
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