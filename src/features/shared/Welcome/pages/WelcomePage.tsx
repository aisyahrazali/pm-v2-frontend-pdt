import { Link } from 'react-router-dom';
import {
    BuildingIcon,
    UsersIcon,
    ClockIcon,
    ShieldCheckIcon,
    ArrowRightIcon,
    StarIcon
} from 'lucide-react';

export default function WelcomePage() {
    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-indigo-50">
            {/* Hero Section */}
            <div className="relative overflow-hidden">
                <div className="max-w-7xl mx-auto">
                    <div className="relative z-10 pb-8 sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                                    <span className="block xl:inline">Welcome to</span>{' '}
                                    <span className="block text-indigo-600 xl:inline">Cloud City</span>
                                </h1>
                                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    Your comprehensive property management solution. Streamline operations,
                                    enhance tenant experiences, and manage your properties with ease.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow">
                                        <Link
                                            to="/dashboard"
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 md:py-4 md:text-lg md:px-10 transition-colors"
                                        >
                                            Get Started
                                            <ArrowRightIcon className="ml-2 h-5 w-5" />
                                        </Link>
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <Link
                                            to="/post"
                                            className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-indigo-700 bg-indigo-100 hover:bg-indigo-200 md:py-4 md:text-lg md:px-10 transition-colors"
                                        >
                                            View Posts
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>

                {/* Hero Image/Illustration */}
                <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2">
                    <div className="h-56 w-full bg-gradient-to-r from-purple-400 via-pink-500 to-red-500 sm:h-72 md:h-96 lg:w-full lg:h-full flex items-center justify-center">
                        <BuildingIcon className="h-32 w-32 text-white opacity-80" />
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
                            Features
                        </h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Everything you need to manage your properties
                        </p>
                        <p className="mt-4 max-w-2xl text-xl text-gray-500 lg:mx-auto">
                            Cloud City provides comprehensive tools for modern property management,
                            from tenant communication to maintenance tracking.
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 md:gap-x-8 md:gap-y-10">
                            {/* Feature 1 */}
                            <div className="relative">
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                                    <UsersIcon className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                                    Tenant Management
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500">
                                    Efficiently manage tenant information, lease agreements, and communication
                                    all in one centralized platform.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="relative">
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                                    <ClockIcon className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                                    Maintenance Scheduling
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500">
                                    Schedule and track maintenance requests, assign tasks to staff,
                                    and ensure timely completion of all property maintenance.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="relative">
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                                    <ShieldCheckIcon className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                                    Secure & Reliable
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500">
                                    Bank-level security ensures your data is protected with encryption,
                                    regular backups, and compliance with industry standards.
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div className="relative">
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-indigo-500 text-white">
                                    <BuildingIcon className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                                    Multi-Property Support
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500">
                                    Manage multiple properties from a single dashboard with property-specific
                                    settings and customizable workflows.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Section */}
            <div className="bg-indigo-50 py-12">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <h2 className="text-3xl font-extrabold text-gray-900">
                            Trusted by Property Managers Worldwide
                        </h2>
                        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                            <div className="bg-white rounded-lg shadow-lg p-8">
                                <div className="text-4xl font-bold text-indigo-600">1000+</div>
                                <div className="mt-2 text-lg text-gray-600">Properties Managed</div>
                            </div>
                            <div className="bg-white rounded-lg shadow-lg p-8">
                                <div className="text-4xl font-bold text-indigo-600">5000+</div>
                                <div className="mt-2 text-lg text-gray-600">Happy Tenants</div>
                            </div>
                            <div className="bg-white rounded-lg shadow-lg p-8">
                                <div className="text-4xl font-bold text-indigo-600">99.9%</div>
                                <div className="mt-2 text-lg text-gray-600">Uptime</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-indigo-600">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:py-16 lg:px-8 lg:flex lg:items-center lg:justify-between">
                    <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
                        <span className="block">Ready to get started?</span>
                        <span className="block text-indigo-200">Begin managing your properties today.</span>
                    </h2>
                    <div className="mt-8 flex lg:mt-0 lg:flex-shrink-0">
                        <div className="inline-flex rounded-md shadow">
                            <Link
                                to="/dashboard"
                                className="inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-indigo-600 bg-white hover:bg-indigo-50 transition-colors"
                            >
                                Get Started
                                <ArrowRightIcon className="ml-2 h-5 w-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Footer */}
            <footer className="bg-white">
                <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                    <div className="text-center">
                        <div className="flex justify-center items-center mb-4">
                            <BuildingIcon className="h-8 w-8 text-indigo-600 mr-2" />
                            <span className="text-2xl font-bold text-gray-900">Cloud City</span>
                        </div>
                        <p className="text-gray-500">
                            © 2025 Cloud City. All rights reserved. Making property management simple and efficient.
                        </p>
                        <div className="mt-4 flex justify-center space-x-1">
                            {[...Array(5)].map((_, i) => (
                                <StarIcon key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                            ))}
                        </div>
                    </div>
                </div>
            </footer>
        </div>
    );
};


