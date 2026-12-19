import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { LanguageProvider } from './context/LanguageContext';
import { Footer, Header } from './components';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { PrincipalMessagePage } from './pages/PrincipalMessagePage';
import { VisionMissionPage } from './pages/VisionMissionPage';
import { ClassDetailPage } from './pages/ClassDetailPage';
import { AdmissionProcessPage } from './pages/AdmissionProcessPage';
import { AdmissionFormPage } from './pages/AdmissionFormPage';
import { FaqPage } from './pages/FaqPage';

/** Handles smooth hash scrolling on section links and scroll-to-top on page transitions. */
function ScrollManager() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const id = hash.replace('#', '');
      const timer = window.setTimeout(() => {
        const target = document.getElementById(id);
        if (target) {
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
      return () => window.clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <LanguageProvider>
      <BrowserRouter>
        <ScrollManager />
        <div className="min-h-screen flex flex-col bg-[#FAF7F0] text-[#10261E]">
          <Header />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/principal-message" element={<PrincipalMessagePage />} />
              <Route path="/vision-mission" element={<VisionMissionPage />} />

              {/* Class & Maktab Pages */}
              <Route path="/play" element={<ClassDetailPage slug="play" />} />
              <Route path="/nursery" element={<ClassDetailPage slug="nursery" />} />
              <Route path="/class-1" element={<ClassDetailPage slug="class-1" />} />
              <Route path="/class-2" element={<ClassDetailPage slug="class-2" />} />
              <Route path="/class-3" element={<ClassDetailPage slug="class-3" />} />
              <Route path="/class-4" element={<ClassDetailPage slug="class-4" />} />
              <Route path="/class-5" element={<ClassDetailPage slug="class-5" />} />
              <Route
                path="/after-school-maktab"
                element={<ClassDetailPage slug="after-school-maktab" />}
              />

              {/* Admission & FAQ */}
              <Route path="/admission-process" element={<AdmissionProcessPage />} />
              <Route path="/admission-form" element={<AdmissionFormPage />} />
              <Route path="/faq" element={<FaqPage />} />

              <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </LanguageProvider>
  );
}
