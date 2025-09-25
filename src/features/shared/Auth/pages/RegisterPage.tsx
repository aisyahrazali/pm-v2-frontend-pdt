import { useState } from "react";
import { Header } from "../../../../components/custom/authentication/Header";
import { HeroSection } from "../../../../components/custom/authentication/HeroSection";
import { Toaster } from "sonner";
import { RegisterForm } from "../components/RegisterForm";

export default function RegisterPage() {
    const [currentPage] = useState<'login' | 'forgot-password' | 'activation-otp' | 'account-activation' | 'create-password' | 'manage-account' | 'login-as'>('login');


    return (
        <div className="min-h-screen bg-[rgba(255,255,255,1)] flex flex-col">
            <Header />

            <main className="flex-1 flex flex-col lg:flex-row">
                {/* Conditional layout based on current page */}
                {currentPage !== 'login-as' && (
                    <>
                        {/* Left side - Hero Section */}
                        <div className="lg:w-1/2 bg-gray-50">
                            <HeroSection />
                        </div>

                        {/* Right side - Form */}
                        <div className="lg:w-1/2 bg-white flex items-center justify-center">
                            {currentPage === 'login' && (
                                <RegisterForm />
                            )}
                        </div>
                    </>
                )}

            </main>

            <Toaster position="top-right" />
        </div>
    );
}