import { CoinSvg, CoinsBalanceRow } from '../styled-components/CoinIcon.styles';
import { formatCoins } from '../utils/skins';

interface CoinIconProps {
  size?: number;
}

export function CoinIcon({ size = 16 }: CoinIconProps) {
  return (
    <CoinSvg
      $size={size}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <circle cx="16" cy="16" r="15" fill="#B45309" />
      <circle cx="16" cy="16" r="13" fill="#FBBF24" />
      <circle cx="16" cy="16" r="10.5" fill="#F59E0B" />
      <circle cx="16" cy="16" r="9" stroke="#FDE68A" strokeWidth="1.5" />
      <path
        d="M16 8.5c-2.8 0-4.8 1.6-4.8 3.6 0 1.5 1.1 2.6 3.1 3.1l1.7.4c1.2.3 1.7.7 1.7 1.4 0 .9-1 1.5-2.3 1.5-1.2 0-2.2-.5-2.6-1.2l-1.8.8c.7 1.5 2.4 2.4 4.4 2.5v1.9h1.6v-1.9c2.2-.2 4-1.6 4-3.7 0-1.7-1.2-2.8-3.4-3.3l-1.7-.4c-1-.2-1.5-.6-1.5-1.2 0-.8.8-1.3 2-1.3 1.1 0 1.9.4 2.3 1l1.7-.9c-.7-1.2-2.1-2-4-2V8.5H16z"
        fill="#FEF3C7"
      />
    </CoinSvg>
  );
}

interface CoinsBalanceProps {
  amount: number;
  iconSize?: number;
}

export function CoinsBalance({ amount, iconSize = 16 }: CoinsBalanceProps) {
  return (
    <CoinsBalanceRow>
      <CoinIcon size={iconSize} />
      {formatCoins(amount)}
    </CoinsBalanceRow>
  );
}
