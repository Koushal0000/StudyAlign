import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CompareProvider } from './context/CompareContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';
import { CoursesPage } from './pages/CoursesPage';
import { ComparePage } from './pages/ComparePage';
import { CounsellingPage } from './pages/CounsellingPage';
import { DestinationsPage } from './pages/DestinationsPage';

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <CompareProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<HomePage />} />
              <Route path="/courses" element={<CoursesPage />} />
              <Route path="/compare" element={<ComparePage />} />
              <Route path="/counselling" element={<CounsellingPage />} />
              <Route path="/destinations" element={<DestinationsPage />} />
              <Route path="*" element={<Navigate to="/" replace />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CompareProvider>
    </MotionConfig>
  );
}
