import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import Layout from './components/Layout';
import ScrollToTop from './components/ScrollToTop';
import HomePage from './pages/HomePage';
import AboutUsPage from './pages/AboutUsPage';
import OurAdvocatesPage from './pages/OurAdvocatesPage';
import AreasOfPracticePage from './pages/AreasOfPracticePage';
import PracticeAreaDetailPage from './pages/PracticeAreaDetailPage';
import OurServicesPage from './pages/OurServicesPage';
import BookAppointmentPage from './pages/BookAppointmentPage';
import ContactUsPage from './pages/ContactUsPage';
import PrivacyPolicyPage from './pages/PrivacyPolicyPage';
import DisclaimerPage from './pages/DisclaimerPage';

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/home" element={<Navigate to="/" replace />} />
            <Route path="/about-us" element={<AboutUsPage />} />
            <Route path="/our-advocates" element={<OurAdvocatesPage />} />
            <Route path="/areas-of-practice" element={<AreasOfPracticePage />} />
            <Route path="/civil-law" element={<PracticeAreaDetailPage areaKey="civil-law" />} />
            <Route
              path="/criminal-law"
              element={<PracticeAreaDetailPage areaKey="criminal-law" />}
            />
            <Route
              path="/family-divorce-law"
              element={<PracticeAreaDetailPage areaKey="family-divorce-law" />}
            />
            <Route
              path="/property-real-estate-law"
              element={<PracticeAreaDetailPage areaKey="property-real-estate-law" />}
            />
            <Route
              path="/corporate-business-law"
              element={<PracticeAreaDetailPage areaKey="corporate-business-law" />}
            />
            <Route
              path="/consumer-protection-law"
              element={<PracticeAreaDetailPage areaKey="consumer-protection-law" />}
            />
            <Route path="/our-services" element={<OurServicesPage />} />
            <Route path="/book-appointment" element={<BookAppointmentPage />} />
            <Route path="/contact-us" element={<ContactUsPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </LanguageProvider>
  );
}
