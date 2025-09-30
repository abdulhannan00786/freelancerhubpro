import React from "react";
import { BrowserRouter, Routes as RouterRoutes, Route } from "react-router-dom";
import ScrollToTop from "components/ScrollToTop";
import ErrorBoundary from "components/ErrorBoundary";
import NotFound from "pages/NotFound";
import TrustVerificationCenter from './pages/trust-verification-center';
import ProjectManagementHub from './pages/project-management-hub';
import PaymentEscrowCenter from './pages/payment-escrow-center';
import ProfessionalProfiles from './pages/professional-profiles';
import MarketplaceDiscovery from './pages/marketplace-discovery';
import PaymentCheckout from './pages/payment-checkout';
import PaymentDemo from './pages/payment-demo';
import TestComponents from './pages/test-components';
import Homepage from './pages/homepage';

const Routes = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
      <ScrollToTop />
      <RouterRoutes>
        {/* Define your route here */}
        <Route path="/" element={<Homepage />} />
        <Route path="/trust-verification-center" element={<TrustVerificationCenter />} />
        <Route path="/project-management-hub" element={<ProjectManagementHub />} />
        <Route path="/payment-escrow-center" element={<PaymentEscrowCenter />} />
        <Route path="/professional-profiles" element={<ProfessionalProfiles />} />
        <Route path="/marketplace-discovery" element={<MarketplaceDiscovery />} />
        <Route path="/payment-checkout" element={<PaymentCheckout />} />
        <Route path="/payment-demo" element={<PaymentDemo />} />
        <Route path="/test-components" element={<TestComponents />} />
        <Route path="/homepage" element={<Homepage />} />
        <Route path="*" element={<NotFound />} />
      </RouterRoutes>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default Routes;
