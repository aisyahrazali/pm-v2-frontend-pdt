import { useEffect, useState } from "react";
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { Header } from "../../../../components/custom/authentication/Header";
import { HeroSection } from "../../../../components/custom/authentication/HeroSection";
import { AccountActivationForm } from "../components/AccountActivationForm";

export default function AccountActivationPage() {
    const navigate = useNavigate();
    const [activationData] = useState<{
        identifier: string;
        isPhone: boolean;
        userName: string;
    }>({
        identifier: sessionStorage.getItem('activationIdentifier') || 'user@example.com',
        isPhone: sessionStorage.getItem('activationIsPhone') === 'true',
        userName: sessionStorage.getItem('activationUserName') || 'User'
    });

    // Get reCAPTCHA site key from environment variables
    const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

    // Verify necessary data is present
    useEffect(() => {
        if (!sessionStorage.getItem('activationIdentifier')) {
            navigate('/login');
        }
    }, [navigate]);

    if (!recaptchaSiteKey) {
        console.warn('reCAPTCHA site key not found. Please set VITE_RECAPTCHA_SITE_KEY in your environment variables.');
    }

    const showLogin = () => {
        // Clear session storage and go back to login page
        sessionStorage.removeItem('activationIdentifier');
        sessionStorage.removeItem('activationIsPhone');
        sessionStorage.removeItem('activationUserName');
        navigate('/login');
    };

    const goBackToOTP = () => {
        navigate('/one-time-password');
    };

    const showCreatePassword = () => {
        // Store data in session storage and navigate to create password
        sessionStorage.setItem('passwordIdentifier', activationData.identifier);
        sessionStorage.setItem('passwordIsPhone', String(activationData.isPhone));
        sessionStorage.setItem('passwordUserName', activationData.userName);

        navigate('/create-password');
    };

    return (
        <GoogleReCaptchaProvider reCaptchaKey={recaptchaSiteKey || ''}>
            <div className="min-h-screen bg-[rgba(255,255,255,1)] flex flex-col">
                <Header />

                <main className="flex flex-col flex-1 lg:flex-row">
                    {/* Left side - Hero Section */}
                    <div className="lg:w-1/2 bg-gray-50">
                        <HeroSection />
                    </div>

                    {/* Right side - Form */}
                    <div className="flex items-center justify-center bg-white lg:w-1/2">
                        <AccountActivationForm
                            identifier={activationData.identifier}
                            userName={activationData.userName}
                            onBack={goBackToOTP}
                            onCancel={showLogin}
                            onComplete={showCreatePassword}
                        />
                    </div>
                </main>

                <Toaster position="top-right" />
            </div>
        </GoogleReCaptchaProvider>
    );
}
