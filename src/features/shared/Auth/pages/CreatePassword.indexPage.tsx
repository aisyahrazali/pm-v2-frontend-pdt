import { useEffect } from "react";
import { GoogleReCaptchaProvider } from 'react-google-recaptcha-v3';
import { useNavigate } from "react-router-dom";
import { Toaster } from "sonner";
import { Header } from "../../../../components/custom/authentication/Header";
import { HeroSection } from "../../../../components/custom/authentication/HeroSection";
import { CreatePasswordForm } from "../components/CreatePasswordForm";

export default function CreatePasswordPage() {
    const navigate = useNavigate();

    // Get reCAPTCHA site key from environment variables
    const recaptchaSiteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

    // Verify necessary data is present
    useEffect(() => {
        if (!sessionStorage.getItem('passwordIdentifier')) {
            navigate('/login');
        }
    }, [navigate]);

    if (!recaptchaSiteKey) {
        console.warn('reCAPTCHA site key not found. Please set VITE_RECAPTCHA_SITE_KEY in your environment variables.');
    }

    const showLogin = () => {
        // Clear all session storage and go back to login page
        sessionStorage.removeItem('passwordIdentifier');
        sessionStorage.removeItem('passwordIsPhone');
        sessionStorage.removeItem('passwordUserName');
        navigate('/login');
    };

    const goBackToActivation = () => {
        navigate('/account-activation');
    };

    const handlePasswordCreated = () => {
        // Clear all session storage and show login with success message
        sessionStorage.removeItem('passwordIdentifier');
        sessionStorage.removeItem('passwordIsPhone');
        sessionStorage.removeItem('passwordUserName');
        sessionStorage.removeItem('activationIdentifier');
        sessionStorage.removeItem('activationIsPhone');
        sessionStorage.removeItem('activationUserName');
        sessionStorage.removeItem('otpIdentifier');
        sessionStorage.removeItem('otpIsPhone');
        sessionStorage.removeItem('otpUserName');

        navigate('/login');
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
                        <CreatePasswordForm
                            onBack={goBackToActivation}
                            onCancel={showLogin}
                            onComplete={handlePasswordCreated}
                        />
                    </div>
                </main>

                <Toaster position="top-right" />
            </div>
        </GoogleReCaptchaProvider>
    );
}
