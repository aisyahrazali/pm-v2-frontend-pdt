import { useEffect, useState } from 'react';
import type { Post } from '../types/Post';
import { deletePost, getPosts } from '../api/postService';
import { Link } from 'react-router-dom';


export default function PostListPage() {

    const [posts, setPosts] = useState<Post[]>([]);

    useEffect(() => {
        getPosts().then(res => setPosts(res.data));
    })

    const handleDelete = (id: number) => {
        if (confirm("Are you sure you want to delete this post?")) {
            deletePost(id).then(() => {
                setPosts(posts.filter(post => post.id !== id));
            }).catch(err => {
                console.error("Error deleting post:", err);
                alert("Failed to delete post. Please try again.");
            });
        }
    };
    return (
        <div className="p-6 bg-white">
            <div className="mb-6 ">
                <h1 className="text-2xl font-bold text-gray-900 mb-2">Posts Management</h1>
                <p className="text-gray-600">Manage your blog posts</p>
                <div className="mt-6 flex justify-between items-center">
                    <Link to="/post/create"
                        className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md font-medium transition-colors">
                        Add New Post
                    </Link>
                </div>
            </div>

            <div className="overflow-x-auto shadow-lg rounded-lg border border-gray-200">
                <table className="min-w-full bg-white">
                    <thead className="bg-gray-50">
                        <tr>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                ID
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Title
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Body
                            </th>
                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                                Actions
                            </th>
                        </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                        {posts.map((post) => (
                            <tr key={post.id} className="hover:bg-gray-50 transition-colors">
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                                    {post.id}
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap">
                                    <div className="text-sm font-medium text-gray-900">{post.title}</div>
                                </td>
                                <td className="px-6 py-4">
                                    <div className="text-sm text-gray-900 max-w-xs truncate">
                                        {post.body}
                                    </div>
                                </td>
                                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                                    <div className="flex space-x-2">
                                        <Link
                                            to={`/post/show/${post.id}`}
                                            className="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors"
                                        >
                                            Show
                                        </Link>
                                        <Link
                                            to={`/post/edit/${post.id}`}
                                            className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors"
                                        >
                                            Edit
                                        </Link>
                                        <button
                                            onClick={() => handleDelete(post.id)}
                                            className="bg-red-600 hover:bg-red-700 text-white px-3 py-1.5 rounded-md text-xs font-medium transition-colors"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

        </div>
    );
}