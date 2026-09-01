import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ThemeProvider } from 'styled-components';
import { MainLayout } from './components/layout/components/MainLayout';
import { AccountProvider } from './context/AccountContext';
import { FriendRoomProvider } from './context/FriendRoomContext';
import { LanguageProvider } from './context/LanguageContext';
import { PlayerProvider } from './context/PlayerContext';
import { SettingsUiProvider } from './context/SettingsUiContext';
import { OnboardingGate } from './features/auth/components/OnboardingGate';
import { DeepLinkListener } from './features/auth/components/DeepLinkListener';
import { NicknamePage } from './features/auth/page/NicknamePage';
import { RegisterPage } from './features/auth/page/RegisterPage';
import { BattlePage } from './features/battle/page/BattlePage';
import { FriendBattlePage } from './features/battle/page/FriendBattlePage';
import { FriendsPage } from './features/friends/page/FriendsPage';
import { HomePage } from './features/home/page/HomePage';
import { InventoryPage } from './features/inventory/page/InventoryPage';
import { PrivacyPage } from './features/privacy/page/PrivacyPage';
import { QuestsPage } from './features/quests/page/QuestsPage';
import { RatingPage } from './features/rating/page/RatingPage';
import { SettingsPage } from './features/settings/page/SettingsPage';
import { ShopPage } from './features/shop/page/ShopPage';
import { FramesShopPage } from './features/shop/page/FramesShopPage';
import { theme } from './theme/theme';

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <LanguageProvider>
        <PlayerProvider>
          <AccountProvider>
            <SettingsUiProvider>
              <FriendRoomProvider>
                <HashRouter>
                  <DeepLinkListener />
                  <Routes>
                    <Route element={<OnboardingGate />}>
                      <Route path="register" element={<RegisterPage />} />
                      <Route path="nickname" element={<NicknamePage />} />
                      <Route element={<MainLayout />}>
                        <Route index element={<HomePage />} />
                        <Route path="rating" element={<RatingPage />} />
                        <Route path="friends" element={<FriendsPage />} />
                        <Route path="quests" element={<QuestsPage />} />
                        <Route path="inventory" element={<InventoryPage />} />
                        <Route path="shop" element={<ShopPage />} />
                        <Route
                          path="shop/frames"
                          element={<FramesShopPage />}
                        />
                        <Route path="settings" element={<SettingsPage />} />
                        <Route path="privacy" element={<PrivacyPage />} />
                      </Route>
                      <Route
                        path="battle/friend"
                        element={<FriendBattlePage />}
                      />
                      <Route path="battle/:mode" element={<BattlePage />} />
                      <Route path="*" element={<Navigate to="/" replace />} />
                    </Route>
                  </Routes>
                </HashRouter>
              </FriendRoomProvider>
            </SettingsUiProvider>
          </AccountProvider>
        </PlayerProvider>
      </LanguageProvider>
    </ThemeProvider>
  );
}
