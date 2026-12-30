import React from 'react';
import { BrowserRouter as Router, Routes, Route, Outlet } from 'react-router-dom';
import ScrollToTop from './components/ScrollToTop';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import SectorDetail from './pages/SectorDetail';
import CaseStudyDetail from './pages/CaseStudyDetail';
import RequestDemoPage from './pages/RequestDemoPage';
import DigitalTwinTransportation from './components/DigitalTwinTransportation';
import DigitalTwinGasDistribution from './pages/DigitalTwinGasDistribution';
import DigitalTwinAirport from './pages/DigitalTwinAirport';
import DigitalTwinWaterUtilities from './pages/DigitalTwinWaterUtilities';
import DigitalTwinRetail from './pages/DigitalTwinRetail';
import DigitalTwinMegaMalls from './pages/DigitalTwinMegaMalls';
import DigitalTwinElectricGrid from './pages/DigitalTwinElectricGrid';
import DigitalTwinOilGas from './pages/DigitalTwinOilGas';
import DigitalTwinBridgesStructures from './pages/DigitalTwinBridgesStructures';
import DigitalTwinWarehouse from './pages/DigitalTwinWarehouse';
import DigitalTwinGIS from './pages/DigitalTwinGIS';
import DigitalTwinPortMaritime from './pages/DigitalTwinPortMaritime';
import DigitalTwinHospital from './pages/DigitalTwinHospital';
import DigitalTwinWaterChiller from "./pages/DigitalTwinWaterChiller";
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsConditions from './pages/TermsConditions';
import ContactUs from './pages/ContactUs';
import Careers from './pages/Careers';
import AboutUs from './pages/AboutUs';

function SiteLayout() {
  return (
    <div className="flex flex-col min-h-screen bg-slate-950">
      <Navbar />
      <main className="flex-grow">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}

function App() {
  return (
    <Router>
      <ScrollToTop />
      <Routes>
        {/* Full-screen lead capture pages without Navbar and Footer */}
        <Route path="/request-demo/:sectorId" element={<RequestDemoPage />} />
        <Route path="/request-demo" element={<RequestDemoPage />} />

        {/* Standard website routes with Navbar and Footer */}
        <Route element={<SiteLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/sector/gas-distribution" element={<DigitalTwinGasDistribution />} />
          <Route path="/sector/airports" element={<DigitalTwinAirport />} />
          <Route path="/sector/water-utilities" element={<DigitalTwinWaterUtilities />} />
          <Route path="/sector/retail-centers" element={<DigitalTwinRetail />} />
          <Route path="/sector/mega-malls" element={<DigitalTwinMegaMalls />} />
          <Route path="/sector/electric-grid" element={<DigitalTwinElectricGrid />} />
          <Route path="/sector/oil-gas" element={<DigitalTwinOilGas />} />
          <Route path="/sector/water-chiller" element={<DigitalTwinWaterChiller />} />
          <Route path="/sector/bridges-structures" element={<DigitalTwinBridgesStructures />} />
          <Route path="/sector/warehouse" element={<DigitalTwinWarehouse />} />
          <Route path="/sector/gis-geospatial" element={<DigitalTwinGIS />} />
          <Route path="/sector/ports-maritime" element={<DigitalTwinPortMaritime />} />
          <Route path="/sector/hospital" element={<DigitalTwinHospital />} />
          <Route path="/sector/transportation" element={<DigitalTwinTransportation />} />
          <Route path="/transportation" element={<DigitalTwinTransportation />} />
          <Route path="/privacy" element={<PrivacyPolicy />} />
          <Route path="/terms" element={<TermsConditions />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/sector/:sectorId" element={<SectorDetail />} />
          <Route path="/case-study/:caseStudyId" element={<CaseStudyDetail />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
