import React, { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import SignupModal from './components/SignupModal';
import DisclaimerModal from './components/DisclaimerModal';
import Home from './pages/Home';
import About from './pages/About';
import Team from './pages/Team';
import Explore from './pages/Explore';
import Subjects from './pages/Subjects';
import SubjectPage from './pages/SubjectPage';
import SearchResults from './pages/SearchResults';
import CaseDetailPage from './pages/CaseDetailPage';
import Contact from './pages/Contact';
import Bookmarks from './pages/Bookmarks';
import { ThemeProvider } from './context/ThemeContext';

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

function AppShell() {
  const [signupOpen, setSignupOpen] = useState(false);
  const [disclaimerOpen, setDisclaimerOpen] = useState(true);

  return (
    <div className="min-h-screen flex flex-col" style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-primary)' }}>
      <ScrollToTop />
      <Navbar onOpenSignup={() => setSignupOpen(true)} />

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/team" element={<Team />} />
          <Route path="/explore" element={<Explore />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/subjects/:slug" element={<SubjectPage />} />
          <Route path="/search" element={<SearchResults />} />
          <Route path="/cases/:slug" element={<CaseDetailPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/bookmarks" element={<Bookmarks />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>

      <Footer />
      <SignupModal isOpen={signupOpen} onClose={() => setSignupOpen(false)} />
      <DisclaimerModal isOpen={disclaimerOpen} onProceed={() => setDisclaimerOpen(false)} />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ThemeProvider>
  );
}
