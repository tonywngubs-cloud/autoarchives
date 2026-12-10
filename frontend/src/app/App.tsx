import { Routes, Route, useLocation } from 'react-router-dom';
import { Suspense, lazy, useEffect, useRef } from 'react';
import { Header } from '../components/layout/Header';
import { Footer } from '../components/layout/Footer';
import { ToastProvider } from '../components/ui/Toast';
import { LoadingSpinner } from '../components/ui/LoadingSpinner';

// Lazy-loaded page components (code splitting)
const BuyerPortal = lazy(() => import('../pages/buyer/BuyerPortal').then(m => ({ default: m.BuyerPortal })));
const OwnerPortal = lazy(() => import('../pages/owner/OwnerPortal').then(m => ({ default: m.OwnerPortal })));
const PartnerForm = lazy(() => import('../pages/partner/PartnerForm').then(m => ({ default: m.PartnerForm })));
const AdminDashboard = lazy(() => import('../pages/admin/AdminDashboard').then(m => ({ default: m.AdminDashboard })));
const ReportView = lazy(() => import('../pages/report/ReportView').then(m => ({ default: m.ReportView })));
const NotFound = lazy(() => import('../pages/NotFound').then(m => ({ default: m.NotFound })));

// View Transitions helper - enables smooth page transitions
function ViewTransitionWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isTransitioning = useRef(false);
  const previousPathname = useRef(location.pathname);

  // Trigger View Transition on navigation
  useEffect(() => {
    if (typeof document === 'undefined' || !document.startViewTransition) {
      return;
    }

    // Skip transition for same-path navigation
    if (location.pathname === previousPathname.current) {
      return;
    }

    isTransitioning.current = true;
    previousPathname.current = location.pathname;

    // The actual transition is handled by the browser via the @view-transition
    // CSS rule in motion.css. This effect ensures we track navigation state.
  }, [location.pathname]);

  return <>{children}</>;
}

function App() {
  const { pathname } = useLocation();
  const isBuyerLanding = pathname === '/' || pathname.startsWith('/check/');

  return (
    <ToastProvider>
      <div className={`app-layout${isBuyerLanding ? ' landing-layout' : ''}`}>
        {!isBuyerLanding && <Header />}
        <main className="main-content page-transition" id="main-content">
          <ViewTransitionWrapper>
            <Suspense fallback={<LoadingSpinner size="lg" aria-label="Loading page" />}>
              <Routes>
                {/* Public Buyer Portal - No Auth Required */}
                <Route path="/" element={<BuyerPortal />} />
                <Route path="/check/:vin" element={<BuyerPortal />} />

                {/* Report View - Public after payment */}
                <Route path="/report/:reportId" element={<ReportView />} />
                <Route path="/report/:reportId/pdf" element={<ReportView />} />

                {/* Owner Portal - Requires Auth */}
                <Route path="/owner" element={<OwnerPortal />} />
                <Route path="/owner/claim" element={<OwnerPortal />} />
                <Route path="/owner/vehicle/:vin" element={<OwnerPortal />} />

                {/* Partner Forms - Secret Code Auth */}
                <Route path="/partner/:type/:secretCode" element={<PartnerForm />} />
                <Route path="/partner/:type" element={<PartnerForm />} />

                {/* Admin Dashboard - Requires Admin Auth */}
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/*" element={<AdminDashboard />} />

                {/* 404 */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </Suspense>
          </ViewTransitionWrapper>
        </main>
        {!isBuyerLanding && <Footer />}
      </div>
    </ToastProvider>
  );
}

export default App;