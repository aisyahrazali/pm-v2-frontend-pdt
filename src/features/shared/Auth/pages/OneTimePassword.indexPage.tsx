import { useState } from "react";
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { Header } from "../../../../components/custom/authentication/Header";
import { HeroSection } from "../../../../components/custom/authentication/HeroSection";
import { OTPForm } from "../components/OTPForm";

export default function OneTimePassword() {
    const navigate = useNavigate();
    const [activationData] = useState<{
        identifier: string;
        isPhone: boolean;
        userName?: string;
    }>({
        identifier: sessionStorage.getItem('otpIdentifier') || 'user@example.com',
        isPhone: sessionStorage.getItem('otpIsPhone') === 'true',
        userName: sessionStorage.getItem('otpUserName') || undefined
    });

    // Get reCAPTCHA site key from environment variables
    const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

    if (!recaptchaSiteKey) {
        console.warn('reCAPTCHA site key not found. Please set VITE_RECAPTCHA_SITE_KEY in your environment variables.');
    }

    const showLogin = () => {
        // Clear session storage and go back to login page
        sessionStorage.removeItem('otpIdentifier');
        sessionStorage.removeItem('otpIsPhone');
        sessionStorage.removeItem('otpUserName');
        navigate('/login');
    };

    const showAccountActivation = () => {
        // Store data in session storage and navigate to account activation
        const updatedData = {
            ...activationData,
            userName: 'Naddy Young' // Mock user name
        };

        sessionStorage.setItem('activationUserName', updatedData.userName || '');
        sessionStorage.setItem('activationIdentifier', updatedData.identifier);
        sessionStorage.setItem('activationIsPhone', String(updatedData.isPhone));

        navigate('/account-activation');
    };





    return (
        <GoogleReCaptchaProvider reCaptchaKey={recaptchaSiteKey || ''}>
            <div className="min-h-screen bg-[rgba(255,255,255,1)] flex flex-col">
                <Header />

                <main className="flex flex-col flex-1 lg:flex-row">
                    <>
                        {/* Left side - Hero Section */}
                        <div className="lg:w-1/2 bg-gray-50">
                            <HeroSection />
                        </div>

                        {/* Right side - Form */}
                        <div className="flex items-center justify-center bg-white lg:w-1/2">



                            <OTPForm
                                identifier={activationData.identifier}
                                isPhone={activationData.isPhone}
                                onBack={showLogin}
                                onCancel={showLogin}
                                isActivationFlow={true}
                                onActivationComplete={showAccountActivation}
                            />




                        </div>
                    </>

                </main>

                <Toaster position="top-right" />
            </div>
        </GoogleReCaptchaProvider>
    );
}