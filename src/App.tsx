import { Suspense, lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import MainLayout from '@/components/layout/MainLayout';
import LoadingScreen from '@/components/ui/LoadingScreen';
import { useProfile } from '@/context/ProfileContext';

const ProfileSelectPage = lazy(() => import('@/pages/ProfileSelectPage'));
const HomePage = lazy(() => import('@/pages/HomePage'));
const BrowsePage = lazy(() => import('@/pages/BrowsePage'));
const SearchPage = lazy(() => import('@/pages/SearchPage'));
const MyListPage = lazy(() => import('@/pages/MyListPage'));
const NotFoundPage = lazy(() => import('@/pages/NotFoundPage'));

/** Redirects to profile selection until a profile is active, mirroring the real product's gate. */
function RequireProfile({ children }: { children: React.ReactNode }) {
  const { activeProfile } = useProfile();
  if (!activeProfile) return <Navigate to="/profiles" replace />;
  return <>{children}</>;
}

export default function App() {
  return (
    <Suspense fallback={<LoadingScreen />}>
      <Routes>
        <Route path="/profiles" element={<ProfileSelectPage />} />

        <Route
          element={
            <RequireProfile>
              <MainLayout />
            </RequireProfile>
          }
        >
          <Route path="/" element={<HomePage />} />
          <Route path="/browse/:kind" element={<BrowsePage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route path="/my-list" element={<MyListPage />} />
        </Route>

        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </Suspense>
  );
}
