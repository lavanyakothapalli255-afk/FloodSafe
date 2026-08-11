import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { LocationProvider } from '@/context/LocationContext';
import Layout from '@/components/Layout';
import Home from '@/pages/Home';
import FloodMonitoring from '@/pages/FloodMonitoring';
import SafeShelters from '@/pages/SafeShelters';
import EmergencyContacts from '@/pages/EmergencyContacts';
import SafetyGuidelines from '@/pages/SafetyGuidelines';
import EmergencyChecklist from '@/pages/EmergencyChecklist';
import AiAssistant from '@/pages/AiAssistant';
import CommunityReporting from '@/pages/CommunityReporting';
import FloodStatistics from '@/pages/FloodStatistics';
import Alerts from '@/pages/Alerts';
import About from '@/pages/About';
import NotFound from '@/pages/NotFound';
import './index.css';

const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Home /> },
      { path: 'flood-monitoring', element: <FloodMonitoring /> },
      { path: 'safe-shelters', element: <SafeShelters /> },
      { path: 'alerts', element: <Alerts /> },
      { path: 'emergency-contacts', element: <EmergencyContacts /> },
      { path: 'safety-guidelines', element: <SafetyGuidelines /> },
      { path: 'emergency-checklist', element: <EmergencyChecklist /> },
      { path: 'ai-assistant', element: <AiAssistant /> },
      { path: 'community-reporting', element: <CommunityReporting /> },
      { path: 'flood-statistics', element: <FloodStatistics /> },
      { path: 'about', element: <About /> },
      { path: '*', element: <NotFound /> },
    ],
  },
]);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <LocationProvider>
      <RouterProvider router={router} />
    </LocationProvider>
  </StrictMode>
);
