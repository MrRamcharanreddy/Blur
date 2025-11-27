import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import Layout from './components/Layout';
import LoadingSpinner from './components/LoadingSpinner';
import CelebrationAnimation from './components/CelebrationAnimation';
// import OnboardingOverlay from './components/OnboardingOverlay'; // Removed

// Lazy load pages
const Home = lazy(() => import('./pages/Home'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const SecretRooms = lazy(() => import('./pages/SecretRooms'));
const RoomChat = lazy(() => import('./pages/RoomChat'));
const Achievements = lazy(() => import('./pages/Achievements'));
const Heatmap = lazy(() => import('./pages/Heatmap'));
const MidnightMode = lazy(() => import('./pages/MidnightMode'));
const Profile = lazy(() => import('./pages/Profile'));
const CompanyRequest = lazy(() => import('./pages/CompanyRequest'));
const PeopleNearby = lazy(() => import('./pages/PeopleNearby'));
const Welcome = lazy(() => import('./pages/Welcome'));
const Notifications = lazy(() => import('./pages/Notifications'));

import { AuthProvider } from './context/AuthContext';
import { MeshProvider } from './context/MeshContext';
import { IdentityProvider } from './context/IdentityContext';
import { GamificationProvider, useGamification } from './context/GamificationContext'; // Modified GamificationProvider import
import { StreakProvider } from './context/StreakContext';
import { NotificationProvider } from './context/NotificationContext';
import { RoomProvider } from './context/RoomContext';
import { QuestProvider } from './context/QuestContext';
import { ThemeProvider } from './context/ThemeContext';
import { RadiusProvider } from './context/RadiusContext';
import { PostProvider } from './context/FirebasePostContext';

import { useNavigate, useLocation } from 'react-router-dom';

const AppContent = () => {
  const { showCelebration, setShowCelebration } = useGamification();
  const navigate = useNavigate();
  const location = useLocation();

  React.useEffect(() => {
    const hasSeenOnboarding = localStorage.getItem('echo_onboarding_seen');
    if (!hasSeenOnboarding && location.pathname !== '/welcome') {
      navigate('/welcome');
    }
  }, [navigate, location]);

  return (
    <>
      <CelebrationAnimation active={showCelebration} onComplete={() => setShowCelebration(false)} />
      {/* <OnboardingOverlay /> */}
      <Suspense fallback={<LoadingSpinner />}>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="midnight" element={<MidnightMode />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="secret-rooms" element={<SecretRooms />} />
            <Route path="requests" element={<CompanyRequest />} />
            <Route path="room/:roomId" element={<RoomChat />} />
            <Route path="achievements" element={<Achievements />} />
            <Route path="map" element={<Heatmap />} />
            <Route path="profile" element={<Profile />} />
            <Route path="people-nearby" element={<PeopleNearby />} />
            <Route path="notifications" element={<Notifications />} />
          </Route>

          <Route path="/welcome" element={<Welcome />} />
        </Routes>
      </Suspense>
    </>
  );
};

import { FloatingRewardsProvider } from './components/ui/FloatingRewards';
import { ScannerProvider } from './context/ScannerContext';

function App() {
  return (
    <AuthProvider>
      <MeshProvider>
        <IdentityProvider>
          <ThemeProvider>
            <RadiusProvider>
              <NotificationProvider>
                <GamificationProvider>
                  <StreakProvider>
                    <QuestProvider>
                      <RoomProvider>
                        <PostProvider>
                          <FloatingRewardsProvider>
                            <ScannerProvider>
                              <BrowserRouter>
                                <AppContent />
                                <Toaster position="top-center" />
                              </BrowserRouter>
                            </ScannerProvider>
                          </FloatingRewardsProvider>
                        </PostProvider>
                      </RoomProvider>
                    </QuestProvider>
                  </StreakProvider>
                </GamificationProvider>
              </NotificationProvider>
            </RadiusProvider>
          </ThemeProvider>
        </IdentityProvider>
      </MeshProvider>
    </AuthProvider>
  );
}

export default App;
