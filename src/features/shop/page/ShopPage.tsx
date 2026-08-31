import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { usePlayer } from '../../../context/PlayerContext';
import {
  EmptyHint,
  PageSubtitle,
  PageTitle,
  ShopGrid,
} from '../../shared/styled-components/Secondary.styles';
import { CoinsBalance } from '../components/CoinIcon';
import { SkinAvatar } from '../components/SkinAvatar';
import {
  CoinsPill,
  FramesShopLink,
  LinkRow,
  ModalActions,
  ModalBackdrop,
  ModalCancel,
  ModalCard,
  ModalConfirm,
  ModalPrice,
  ModalText,
  ModalTitle,
  ShopCard,
  ShopHeader,
} from '../styled-components/Shop.styles';
import {
  getSkinById,
  rarityColors,
  rarityLabels,
  skinsCatalog,
  sortSkinsByRarity,
  type Skin,
} from '../utils/skins';
import { playPurchaseSound } from '../utils/shopSound';

export function ShopPage() {
  const navigate = useNavigate();
  const { player, purchaseSkin, selectSkin } = usePlayer();
  const equippedSkin = getSkinById(player.equippedSkinId);
  const [pendingSkin, setPendingSkin] = useState<Skin | null>(null);

  const confirmBuy = () => {
    if (!pendingSkin) return;
    const message = purchaseSkin(pendingSkin.id, pendingSkin.price);
    setPendingSkin(null);
    if (message.includes('одягнено') || message.includes('куплено')) {
      playPurchaseSound();
    }
    window.alert(message);
    if (message.includes('одягнено')) {
      navigate('/');
    }
  };

  return (
    <>
      <ShopHeader>
        <PageTitle>Магазин</PageTitle>
        <CoinsPill>
          <CoinsBalance amount={player.coins} iconSize={18} />
        </CoinsPill>
      </ShopHeader>
      <PageSubtitle>Купи скін — він одразу одягнеться</PageSubtitle>

      <LinkRow>
        <FramesShopLink type="button" onClick={() => navigate('/shop/frames')}>
          🖼️ Магазин рамок
        </FramesShopLink>
      </LinkRow>

      <EmptyHint>
        Зараз на тобі: {equippedSkin.name}. У магазині скіни різних рідкостей.
      </EmptyHint>

      <ShopGrid>
        {sortSkinsByRarity(skinsCatalog.filter((skin) => skin.price > 0)).map(
          (skin) => {
            const owned = player.ownedSkins.includes(skin.id);
            const equipped = player.equippedSkinId === skin.id;
            const accent = rarityColors[skin.rarity];
            return (
              <ShopCard
                key={skin.id}
                type="button"
                $accent={accent}
                $owned={owned}
                $equipped={equipped}
                onClick={() => {
                  if (equipped) {
                    window.alert(`${skin.name} уже одягнений`);
                    return;
                  }
                  if (owned) {
                    window.alert(selectSkin(skin.id));
                    navigate('/');
                    return;
                  }
                  setPendingSkin(skin);
                }}
              >
                <div className="emoji">
                  <SkinAvatar skinId={skin.id} size={64} />
                </div>
                <div className="title">{skin.name}</div>
                <div className="rarity">{rarityLabels[skin.rarity]}</div>
                <div className="price">
                  {owned ? (
                    'Куплено'
                  ) : (
                    <CoinsBalance amount={skin.price} iconSize={14} />
                  )}
                </div>
                <div className="status">
                  {equipped
                    ? '✓ Одягнено зараз'
                    : owned
                      ? 'Одягнути'
                      : 'Купити і одягнути'}
                </div>
              </ShopCard>
            );
          },
        )}
      </ShopGrid>

      {pendingSkin && (
        <ModalBackdrop onClick={() => setPendingSkin(null)} role="presentation">
          <ModalCard
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="buy-skin-title"
          >
            <SkinAvatar skinId={pendingSkin.id} size={88} />
            <ModalTitle id="buy-skin-title">Купити скін?</ModalTitle>
            <ModalText>
              Ти точно хочеш купити «{pendingSkin.name}» (
              {rarityLabels[pendingSkin.rarity]})?
            </ModalText>
            <ModalText>
              У тебе зараз <CoinsBalance amount={player.coins} iconSize={14} />.
              Після покупки залишиться{' '}
              <CoinsBalance
                amount={Math.max(0, player.coins - pendingSkin.price)}
                iconSize={14}
              />
              .
            </ModalText>
            <ModalPrice>
              Ціна: <CoinsBalance amount={pendingSkin.price} iconSize={16} />
            </ModalPrice>
            <ModalActions>
              <ModalCancel type="button" onClick={() => setPendingSkin(null)}>
                Ні, скасувати
              </ModalCancel>
              <ModalConfirm type="button" onClick={confirmBuy}>
                Так, купити
              </ModalConfirm>
            </ModalActions>
          </ModalCard>
        </ModalBackdrop>
      )}
    </>
  );
}
