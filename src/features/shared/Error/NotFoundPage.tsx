import { useRouteError, Link } from 'react-router-dom';
import { Home, ArrowLeft } from 'lucide-react';

interface RouteError {
    statusText?: string;
    message?: string;
    status?: number;
}

export function NotFoundPage() {
    const error = useRouteError() as RouteError;

    const is404 = error?.status === 404 || !error;

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
                {/* Error Icon */}
                <div className="w-24 h-24 mx-auto mb-6 bg-red-100 rounded-full flex items-center justify-center">
                    <span className="text-4xl font-bold text-red-500">
                        {is404 ? '404' : '!'}
                    </span>
                </div>

                {/* Error Title */}
                <h1 className="text-2xl font-bold text-gray-800 mb-4">
                    {is404 ? 'Page Not Found' : 'Something Went Wrong'}
                </h1>

                {/* Error Description */}
                <p className="text-gray-600 mb-8 leading-relaxed">
                    {is404
                        ? "The page you're looking for doesn't exist or has been moved."
                        : error?.message || error?.statusText || 'An unexpected error occurred.'
                    }
                </p>

                {/* Action Buttons */}
                <div className="space-y-3">
                    <button
                        onClick={() => window.history.back()}
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-blue-500 hover:bg-blue-600 text-white rounded-lg transition-colors duration-200"
                    >
                        <ArrowLeft className="w-4 h-4" />
                        Go Back
                    </button>

                    <Link
                        to="/dashboard"
                        className="w-full flex items-center justify-center gap-2 px-6 py-3 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors duration-200"
                    >
                        <Home className="w-4 h-4" />
                        Go to Dashboard
                    </Link>
                </div>

                {/* Help Text */}
                <p className="mt-6 text-sm text-gray-500">
                    If you believe this is an error, please contact our support team.
                </p>
            </div>
        </div>
    );
}
