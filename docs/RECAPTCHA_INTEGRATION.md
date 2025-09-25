# reCAPTCHA Integration Guide

## What was implemented

✅ **Reusable reCAPTCHA Component** (`src/components/custom/authentication/ReCaptcha.tsx`)
- Created a flexible, reusable component that can be used across different forms
- Supports customization options (size, theme, className)
- Includes proper error handling and TypeScript typing
- Uses environment variables for the site key

✅ **Login Form Integration** (`src/features/main/Authentication/components/LoginForm.tsx`)
- Added reCAPTCHA validation to the login form
- Integrated with existing form validation logic
- Added proper error states and user feedback
- Clears reCAPTCHA token on successful login

✅ **Backend Integration** (`src/features/main/Authentication/services/LoginService.ts`)
- Updated LoginRequest interface to include reCAPTCHA token
- Token is sent to backend for server-side verification

✅ **Environment Configuration** (`.env`)
- Added VITE_RECAPTCHA_SITE_KEY for the reCAPTCHA site key

## How it works

1. **User sees reCAPTCHA widget** in the login form after entering credentials
2. **User completes reCAPTCHA** - the component receives a token
3. **Form validation** checks if reCAPTCHA token exists before allowing submission
4. **Token is sent to backend** along with login credentials for verification
5. **Form clears** reCAPTCHA token on successful login or errors

## Setup Requirements

### 1. Google reCAPTCHA Setup
- Go to [Google reCAPTCHA Admin Console](https://www.google.com/recaptcha/admin)
- Create a new site or use existing one
- Get your Site Key and Secret Key
- Add your domain to the allowed domains list

### 2. Environment Variables
Update your `.env` file with your actual reCAPTCHA site key:
```bash
VITE_RECAPTCHA_SITE_KEY=your_actual_site_key_here
```

### 3. Backend Integration
Your backend needs to verify the reCAPTCHA token. Here's a sample implementation:

```python
# Python/Django example
import requests

def verify_recaptcha(token, secret_key):
    url = 'https://www.google.com/recaptcha/api/siteverify'
    data = {
        'secret': secret_key,
        'response': token
    }
    response = requests.post(url, data=data)
    result = response.json()
    return result.get('success', False)

# In your login endpoint
def login_view(request):
    recaptcha_token = request.data.get('recaptcha_token')
    if recaptcha_token:
        if not verify_recaptcha(recaptcha_token, settings.RECAPTCHA_SECRET_KEY):
            return Response({'error': 'reCAPTCHA verification failed'}, status=400)
    
    # Continue with normal login logic...
```

## Features Included

- ✅ **Form validation** - Prevents submission without reCAPTCHA completion
- ✅ **Error handling** - Shows user-friendly error messages
- ✅ **Token expiration** - Handles reCAPTCHA expiration gracefully
- ✅ **Responsive design** - Centers the reCAPTCHA widget
- ✅ **TypeScript support** - Full type safety
- ✅ **Accessibility** - Proper error messaging for screen readers

## Testing

1. **Valid reCAPTCHA**: Complete the reCAPTCHA and submit the form
2. **Missing reCAPTCHA**: Try to submit without completing reCAPTCHA
3. **Expired reCAPTCHA**: Wait for expiration and test the error handling
4. **Network errors**: Test with network issues to verify error handling

## Customization Options

The ReCaptcha component accepts these props:
- `onChange`: Callback when reCAPTCHA state changes
- `onErrored`: Callback when reCAPTCHA encounters an error
- `onExpired`: Callback when reCAPTCHA expires
- `size`: 'compact' | 'normal' (default: 'normal')
- `theme`: 'light' | 'dark' (default: 'light')
- `className`: Additional CSS classes

Example usage in other forms:
```tsx
<ReCaptcha
  onChange={(token) => setRecaptchaToken(token)}
  onExpired={() => setRecaptchaToken(null)}
  size="compact"
  theme="dark"
  className="my-custom-class"
/>
```
