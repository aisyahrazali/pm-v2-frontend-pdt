import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { getPost, updatePost } from "../api/postService";
import type { Post, PostAttachment } from "../types/Post";
import Dropzone from "../../../../components/custom/dropzone/Dropzone";
import FileItem from "../components/FileItem";

export default function PostEditPage() {
    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [file, setFile] = useState<File | null>(null);
    const [existingAttachments, setExistingAttachments] = useState<PostAttachment[]>([]);
    const navigate = useNavigate();

    useEffect(() => {
        if (id) {
            getPost(id).then((res: { data: Post }) => {
                setTitle(res.data.title);
                setBody(res.data.body);
                // Load existing attachments if available
                if (res.data.attachments) {
                    setExistingAttachments(res.data.attachments);
                }
            });
        }
    }, [id]);

    const handleFiles = (selectedFiles: File[]) => {
        console.log("Selected file:", selectedFiles[0]);
        // Only take the first file for single file upload
        setFile(selectedFiles[0] || null);
    };

    const removeFile = () => {
        setFile(null);
    };

    const removeExistingAttachment = (index: number) => {
        setExistingAttachments(existingAttachments.filter((_, i) => i !== index));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        // Create FormData if there is a file to upload, otherwise send JSON
        if (file) {
            const formData = new FormData();
            formData.append('title', title);
            formData.append('body', body);
            formData.append('files', file); // Single file upload

            // Add existing attachments that weren't removed
            if (existingAttachments.length > 0) {
                formData.append('existing_attachments', JSON.stringify(existingAttachments));
            }

            updatePost(id!, formData)
                .then(() => {
                    console.log('Post updated successfully with file');
                    navigate('/post');
                })
                .catch((err: unknown) => console.error("Error updating post:", err));
        } else {
            // No new file, just update the post data
            const postData = {
                title,
                body,
                files: "", // Empty string for files as required by Post interface
                // Include existing attachments if any
                ...(existingAttachments.length > 0 && { attachments: existingAttachments })
            };

            updatePost(id!, postData)
                .then(() => {
                    console.log('Post updated successfully');
                    navigate('/post');
                })
                .catch((err: unknown) => console.error("Error updating post:", err));
        }
    };


    return (
        <div>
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
                        <div className="flex items-center justify-between mb-2">
                            <label className="block text-sm font-medium text-gray-700">
                                File Upload (Single File)
                            </label>
                            {(existingAttachments.length > 0 || file) && (
                                <div className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                                    Total: {existingAttachments.length + (file ? 1 : 0)} file{(existingAttachments.length + (file ? 1 : 0)) !== 1 ? 's' : ''}
                                </div>
                            )}
                        </div>
                        <div className="w-full">
                            <Dropzone onFilesSelected={handleFiles} accept="image/*,application/pdf,.doc,.docx,.zip,.rar" />
                        </div>
                    </div>

                    {/* Display Existing Attachments */}
                    {existingAttachments.length > 0 && (
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-medium text-gray-700">Existing Attachments:</h3>
                                <span className="text-xs text-gray-500">
                                    {existingAttachments.length} file{existingAttachments.length !== 1 ? 's' : ''}
                                </span>
                            </div>
                            <div className="space-y-2">
                                {existingAttachments.map((attachment, index) => (
                                    <FileItem
                                        key={`existing-${attachment.id || index}`}
                                        file={{
                                            name: attachment.name,
                                            size: attachment.size,
                                            type: attachment.type,
                                            url: attachment.url,
                                            isExisting: true,
                                            isFolder: attachment.isFolder
                                        }}
                                        onRemove={() => removeExistingAttachment(index)}
                                        isExisting={true}
                                    />
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Display Newly Selected File */}
                    {file && (
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <h3 className="text-sm font-medium text-gray-700">New File to Upload:</h3>
                                <span className="text-xs text-gray-500">
                                    1 file
                                </span>
                            </div>
                            <div className="space-y-2">
                                <FileItem
                                    key="new-file"
                                    file={file}
                                    onRemove={removeFile}
                                    isExisting={false}
                                />
                            </div>
                        </div>
                    )}
                    <div>
                        <button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-md font-medium transition-colors"
                        >
                            Save
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}