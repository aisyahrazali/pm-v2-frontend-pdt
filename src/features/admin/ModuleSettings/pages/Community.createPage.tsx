import React from 'react';
import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";
import { createCommunity } from "../services/Community.service";
import CountryDropdown from "../../../../components/custom/dropdown/CountryDropdown";
import TimezoneDropdown from "../../../../components/custom/dropdown/TimezoneDropdown";

export default function CreatePage() {
    const [name, setName] = useState("");
    const [country, setCountry] = useState("");
    const [timezone, setTimezone] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const navigate = useNavigate();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            // Create FormData to handle files
            const formData = new FormData();
            formData.append('name', name);
            formData.append('country', country);
            formData.append('timezone', timezone);


            await createCommunity(formData);
            navigate('/_admin_/community');
        } catch (error) {
            console.error('Error creating community:', error);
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
                    <span className="mr-2 text-2xl font-semibold text-gray-900">Communities</span>{' '}
                    <span className="">Add community</span>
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
                            <label htmlFor="country" className="block text-sm font-medium text-gray-700">
                                Country
                            </label>
                            <CountryDropdown
                                onValueChange={setCountry}
                                placeholder="Select a country"
                                className="mt-1"
                            />
                        </div>
                        <div>
                            <label htmlFor="timezone" className="block text-sm font-medium text-gray-700">
                                Timezone
                            </label>
                            <TimezoneDropdown
                                onValueChange={setTimezone}
                                placeholder="Select a timezone"
                                className="mt-1"
                            />
                        </div>


                        <div>
                            <Link to="/_admin_/community" className="px-4 py-2 font-medium text-black transition-colors bg-gray-200 rounded-md hover:bg-gray-900 hover:text-white mr-7">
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