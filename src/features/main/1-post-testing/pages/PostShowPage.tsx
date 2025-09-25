import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getPost } from "../api/postService";

export default function PostShowPage() {
    const { id } = useParams();
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");
    const [files, setFiles] = useState("");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        if (id) {
            setLoading(true);
            setError("");

            getPost(id)
                .then(res => {

                    setTitle(res.data.title || "No title");
                    setBody(res.data.body || "No body");
                    setFiles(res.data.files || "");
                    setLoading(false);
                })
                .catch(error => {
                    setError(error.message || 'Failed to fetch post');
                    setLoading(false);
                });
        }
    }, [id]);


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

                {/* Debug info */}
                <div className="mb-4 p-2 bg-gray-100 text-sm">
                    <p>Debug: loading = {loading.toString()}, error = "{error}", title = "{title}", body = "{body}"</p>
                </div>

                {loading && <p>Loading...</p>}
                {error && <p className="text-red-500">Error: {error}</p>}
                {!loading && !error && (
                    <>
                        <div>
                            <p><strong>Title:</strong> {title}</p>
                        </div>
                        <div>
                            <p><strong>Body:</strong> {body}</p>
                        </div>
                        <div>
                            <img
                                src={files}
                                alt="Post"
                                style={{ maxWidth: "100%", height: "auto" }}
                            />
                        </div>
                    </>
                )}

            </div>
        </div>
    );
}