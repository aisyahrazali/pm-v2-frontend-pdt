import * as Sentry from "@sentry/react";
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/index.css';
import './utils/i18n/index.ts';

Sentry.init({
  dsn: "http://55e50e7cae964fafad85df4314ae2174@sentry.timeteccloud.com:9000/45",
  integrations: [
    Sentry.browserTracingIntegration(),
  ],
  tracesSampleRate: 1.0,
});

createRoot(document.getElementById('root')!).render(<App />);


