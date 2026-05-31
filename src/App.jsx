import './App.css'
import { Toaster } from "@/components/ui/toaster"
import { QueryClientProvider } from '@tanstack/react-query'
import { queryClientInstance } from '@/lib/query-client'
import VisualEditAgent from '@/lib/VisualEditAgent'
import NavigationTracker from '@/lib/NavigationTracker'
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import PageNotFound from './lib/PageNotFound';
import { AuthProvider, useAuth } from '@/lib/AuthContext';
import UserNotRegisteredError from '@/components/UserNotRegisteredError';
import { LanguageProvider } from '@/lib/LanguageContext';
import { ThemeProvider } from '@/lib/ThemeContext';
import PortfolioLayout from '@/components/portfolio/Layout';

import Home from './pages/Home';
import Portfolio from './pages/Portfolio';
import ProjectDetail from './pages/ProjectDetail';
import Skills from './pages/Skills';
import About from './pages/About';
import Education from './pages/Education';
import Experience from './pages/Experience';
import ExperienceDetail from './pages/ExperienceDetail';
import Contact from './pages/Contact';
import CareerVision from './pages/CareerVision';

const withLayout = (Page) => (
  <PortfolioLayout>
    <Page />
  </PortfolioLayout>
);

const AuthenticatedApp = () => {
  const { isLoadingAuth, isLoadingPublicSettings, authError, navigateToLogin } = useAuth();

  if (isLoadingPublicSettings || isLoadingAuth) {
    return (
      <div className="fixed inset-0 flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-slate-200 border-t-slate-800 rounded-full animate-spin"></div>
      </div>
    );
  }

  if (authError) {
    if (authError.type === 'user_not_registered') {
      return <UserNotRegisteredError />;
    } else if (authError.type === 'auth_required') {
      navigateToLogin();
      return null;
    }
  }

  return (
    <Routes>
      <Route path="/" element={withLayout(About)} />
      <Route path="/portfolio" element={withLayout(Portfolio)} />
      <Route path="/portfolio/:id" element={withLayout(ProjectDetail)} />
      <Route path="/skills" element={withLayout(Skills)} />
      <Route path="/about" element={withLayout(About)} />
      <Route path="/education" element={withLayout(Education)} />
      <Route path="/experience" element={withLayout(Experience)} />
      <Route path="/experience/:id" element={withLayout(ExperienceDetail)} />
      <Route path="/vision" element={withLayout(CareerVision)} />
      <Route path="/contact" element={withLayout(Contact)} />
      <Route path="*" element={<PageNotFound />} />
    </Routes>
  );
};


import SmoothScroll from '@/components/motion/SmoothScroll';

function App() {
  return (
    <AuthProvider>
      <QueryClientProvider client={queryClientInstance}>
        <ThemeProvider>
          <LanguageProvider>
            <Router>
              <SmoothScroll>
                <NavigationTracker />
                <AuthenticatedApp />
              </SmoothScroll>
            </Router>
            <Toaster />
            <VisualEditAgent />
          </LanguageProvider>
        </ThemeProvider>
      </QueryClientProvider>
    </AuthProvider>
  )
}

export default App