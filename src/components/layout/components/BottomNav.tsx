import { useLanguage } from '../../../context/LanguageContext';
import {
  BattleButton,
  NavBar,
  NavItem,
} from '../styled-components/BottomNav.styles';

export function BottomNav() {
  const { t } = useLanguage();

  return (
    <NavBar>
      <NavItem to="/" end>
        <span className="icon">⌂</span>
        {t('home')}
      </NavItem>
      <NavItem to="/inventory">
        <span className="icon">🎒</span>
        {t('inventory')}
      </NavItem>
      <BattleButton to="/battle/quick" aria-label="Battle">
        ⚔
      </BattleButton>
      <NavItem to="/shop">
        <span className="icon">🛒</span>
        {t('shop')}
      </NavItem>
      <NavItem to="/rating">
        <span className="icon">🏆</span>
        {t('rating')}
      </NavItem>
    </NavBar>
  );
}
