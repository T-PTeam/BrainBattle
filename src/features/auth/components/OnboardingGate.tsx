import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useAccount } from '../../../context/AccountContext';

export function OnboardingGate() {
  const { account } = useAccount();
  const location = useLocation();
  const path = location.pathname;

  if (!account) {
    if (path === '/register') {
      return <Outlet />;
    }
    return <Navigate to="/register" replace />;
  }

  if (!account.nicknameSet) {
    if (path === '/nickname') {
      return <Outlet />;
    }
    return <Navigate to="/nickname" replace />;
  }

  if (path === '/register' || path === '/nickname') {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
}
