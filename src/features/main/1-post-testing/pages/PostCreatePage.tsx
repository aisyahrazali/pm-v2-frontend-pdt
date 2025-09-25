import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { createPost } from "../api/postService";
import Dropzone from "../../../../components/custom/dropzone/Dropzone";

export default function PostCreatePage() {
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [files, setFiles] = useState<File[]>([]);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Create FormData to handle files
            const formData = new FormData();
            formData.append('title', title);
            formData.append('body', body);
            formData.append('files', files[0]); // Assuming you want to upload only the first file for simplicity

            // Add files to FormData
            // files.forEach((file, index) => {
            //     formData.append(`files[${index}]`, file);
            // });

            // Call the API with FormData
            await createPost(formData);
            navigate('/post');
        } catch (error) {
            console.error('Error creating post:', error);
            // You might want to show an error message to the user
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleFiles = (selectedFiles: File[]) => {
        console.log("Selected files:", selectedFiles);
        setFiles(selectedFiles);
    };

    const removeFile = (index: number) => {
        setFiles(files.filter((_, i) => i !== index));
    };

    return (
        <div>
            <div className="space-y-6">
                {/* Page Title */}
                <div>
                    <h1 className="text-2xl font-semibold text-gray-900">Community - Discussion</h1>
                </div>
                <div className="p-6 bg-white">
                    <div className="mb-6 ">
                        <h1 className="text-2xl font-bold text-gray-900 mb-2">Posts Management</h1>
                        <p className="text-gray-600">Manage your blog posts</p>
                        <div className="mt-6 flex justify-between items-center">
                            <Link to="/post" className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
                                Back
                            </Link>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="mt-6 space-y-6">
                        <div>
                            <label htmlFor="title" className="block text-sm font-medium text-gray-700">
                                Title
                            </label>
                            <input
                                type="text"
                                id="title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>
                        <div>
                            <label htmlFor="body" className="block text-sm font-medium text-gray-700">
                                Body
                            </label>
                            <textarea
                                id="body"
                                value={body}
                                onChange={(e) => setBody(e.target.value)}
                                rows={6}
                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500"
                                required
                            />
                        </div>

                        {/* File Upload Section */}
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">
                                Attachments
                            </label>
                            <div className="w-full max-w-md">
                                <Dropzone onFilesSelected={handleFiles} accept="image/*" />
                            </div>
                        </div>

                        {/* Display Selected Files */}
                        {files.length > 0 && (
                            <div className="space-y-2">
                                <h3 className="text-sm font-medium text-gray-700">Selected Files:</h3>
                                {files.map((file, index) => (
                                    <div key={index} className="flex items-center justify-between p-2 bg-gray-50 rounded-md">
                                        <span className="text-sm text-gray-600">{file.name}</span>
                                        <button
                                            type="button"
                                            onClick={() => removeFile(index)}
                                            className="text-red-600 hover:text-red-800 text-sm"
                                        >
                                            Remove
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}

                        <div>
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white px-4 py-2 rounded-md font-medium transition-colors"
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