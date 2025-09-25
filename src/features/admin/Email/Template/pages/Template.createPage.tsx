import React, { useState } from 'react';
import { Link, useNavigate } from "react-router-dom";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../../../../components/ui/select";
import { createTemplate } from "../services/Template.service";
import { TEMPLATE_CATEGORIES, getCategoryIndex } from "../types/Template.types";

export default function CreatePage() {
    const [name, setName] = useState('');
    const [subject, setSubject] = useState('');
    const [template, setTemplate] = useState('');
    const [parameters, setParameters] = useState('');
    const [category, setCategory] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        setIsSubmitting(true);

        try {
            // Create FormData to handle template creation
            const formData = new FormData();
            formData.append('name', name);
            formData.append('subject', subject);
            formData.append('template', template);
            formData.append('parameters', parameters);

            // Convert category name to index
            const categoryIndex = category ? getCategoryIndex(category) : 1;
            formData.append('category', (categoryIndex || 1).toString());

            await createTemplate(formData);
            navigate('/_admin_/template');
        } catch (error) {
            console.error('Error creating template:', error);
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
                            <textarea
                                id="template"
                                value={template}
                                onChange={(e) => setTemplate(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="parameters" className="block text-sm font-medium text-gray-700">
                                Parameters
                            </label>
                            <textarea
                                id="parameters"
                                value={parameters}
                                onChange={(e) => setParameters(e.target.value)}
                                className="block w-full mt-1 border-gray-300 rounded-md shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        <div>
                            <label htmlFor="category" className="block text-sm font-medium text-gray-700">
                                Category
                            </label>
                            <Select value={category} onValueChange={setCategory}>
                                <SelectTrigger className="w-full mt-1">
                                    <SelectValue placeholder="Select a category" />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.entries(TEMPLATE_CATEGORIES).map(([key, value]) => (
                                        <SelectItem key={key} value={value}>
                                            {value}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>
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