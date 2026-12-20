import { lazy } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { CompareProvider } from './context/CompareContext';
import { Layout } from './components/layout/Layout';
import { HomePage } from './pages/HomePage';

const CoursesPage = lazy(() =>
  import('./pages/CoursesPage').then((module) => ({ default: module.CoursesPage }))
);
const ComparePage = lazy(() =>
  import('./pages/ComparePage').then((module) => ({ default: module.ComparePage }))
);
const CounsellingPage = lazy(() =>
  import('./pages/CounsellingPage').then((module) => ({ default: module.CounsellingPage }))
);
const DestinationsPage = lazy(() =>
  import('./pages/DestinationsPage').then((module) => ({ default: module.DestinationsPage }))
);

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
