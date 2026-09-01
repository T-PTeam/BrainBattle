import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useLanguage } from '../../../context/LanguageContext';

const Wrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 16px;
  padding-bottom: 32px;
`;

const Header = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  margin-bottom: 4px;

  h2 {
    font-family: ${({ theme }) => theme.fonts.display};
    font-size: 20px;
    font-weight: 800;
  }
`;

const BackBtn = styled.button`
  padding: 8px 12px;
  border-radius: ${({ theme }) => theme.radii.full};
  background: rgba(167, 139, 250, 0.14);
  border: 1px solid rgba(167, 139, 250, 0.4);
  color: #c4b5fd;
  font-weight: 800;
  font-size: 12px;
`;

const Section = styled.section`
  padding: 14px;
  border-radius: ${({ theme }) => theme.radii.md};
  background: ${({ theme }) => theme.colors.card};
  border: 1px solid ${({ theme }) => theme.colors.border};

  h3 {
    font-size: 13px;
    font-weight: 800;
    color: #c4b5fd;
    margin-bottom: 6px;
  }

  p {
    font-size: 12px;
    line-height: 1.6;
    color: ${({ theme }) => theme.colors.textMuted};
  }
`;

export function PrivacyPage() {
  const navigate = useNavigate();
  const { t } = useLanguage();

  return (
    <Wrap>
      <Header>
        <h2>{t('privacyPolicy')}</h2>
        <BackBtn type="button" onClick={() => navigate(-1)}>
          ← {t('close')}
        </BackBtn>
      </Header>

      <Section>
        <h3>Data we store</h3>
        <p>
          BrainBattle stores your login (username), a securely hashed password
          (bcrypt), and your chosen nickname on our servers. Game progress
          (coins, skins, rating, quest state) is stored locally on your device.
        </p>
      </Section>

      <Section>
        <h3>In-App Purchases</h3>
        <p>
          Coin packs are processed through Apple&apos;s StoreKit. We record only
          the Apple transaction ID and the product ID to prevent duplicate
          delivery. No payment details are stored by us.
        </p>
      </Section>

      <Section>
        <h3>Account deletion</h3>
        <p>
          You may delete your account at any time from Settings → Delete
          account. This permanently removes your login, hashed password, and all
          associated purchase records from our servers. Local device data is
          also cleared. Deletion is irreversible.
        </p>
      </Section>

      <Section>
        <h3>Third-party services</h3>
        <p>
          The app uses Apple&apos;s StoreKit for payments. No analytics, ads, or
          tracking SDKs are included. PeerJS is used for peer-to-peer 1v1
          battles; no conversation content is stored.
        </p>
      </Section>

      <Section>
        <h3>Contact</h3>
        <p>
          For privacy-related questions email:{' '}
          <strong>privacy@cashnova.website</strong>
        </p>
      </Section>
    </Wrap>
  );
}
