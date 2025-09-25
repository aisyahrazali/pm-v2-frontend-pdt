// src/components/custom/authentication/ReCaptcha.tsx
import ReCAPTCHA from 'react-google-recaptcha';

interface ReCaptchaProps {
    onChange: (token: string | null) => void;
    onErrored?: () => void;
    onExpired?: () => void;
    size?: 'compact' | 'normal';
    theme?: 'light' | 'dark';
    className?: string;
}

const ReCaptcha = ({
    onChange,
    onErrored,
    onExpired,
    size = 'normal',
    theme = 'light',
    className = ''
}: ReCaptchaProps) => {
    const siteKey = import.meta.env.VITE_RECAPTCHA_SITE_KEY;

    if (!siteKey) {
        console.warn('reCAPTCHA site key not found. Please set VITE_RECAPTCHA_SITE_KEY in your environment variables.');
        return null;
    }

    return (
        <div className={className}>
            <ReCAPTCHA
                sitekey={siteKey}
                onChange={onChange}
                onErrored={onErrored}
                onExpired={onExpired}
                size={size}
                theme={theme}
            />
        </div>
    );
};

export default ReCaptcha;
