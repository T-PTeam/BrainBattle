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
import { FramedAvatar } from '../components/FramedAvatar';
import {
  CoinsPill,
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
  SoftLink,
} from '../styled-components/Shop.styles';
import {
  frameRarityColors,
  frameRarityLabels,
  framesCatalog,
  getFrameById,
  sortFramesByRarity,
  type AvatarFrameItem,
} from '../utils/frames';
import { playPurchaseSound } from '../utils/shopSound';

export function FramesShopPage() {
  const navigate = useNavigate();
  const { player, purchaseFrame, selectFrame } = usePlayer();
  const equippedFrame = getFrameById(player.equippedFrameId);
  const [pendingFrame, setPendingFrame] = useState<AvatarFrameItem | null>(
    null,
  );

  const confirmBuy = () => {
    if (!pendingFrame) return;
    const message = purchaseFrame(pendingFrame.id, pendingFrame.price);
    setPendingFrame(null);
    if (message.includes('одягнено') || message.includes('куплено')) {
      playPurchaseSound();
    }
    window.alert(message);
  };

  return (
    <>
      <ShopHeader>
        <PageTitle>Рамки</PageTitle>
        <CoinsPill>
          <CoinsBalance amount={player.coins} iconSize={18} />
        </CoinsPill>
      </ShopHeader>
      <PageSubtitle>
        Обери рамку для аватарки. Зараз: {equippedFrame.name}
      </PageSubtitle>

      <LinkRow>
        <SoftLink type="button" onClick={() => navigate('/shop')}>
          🛒 Скіни
        </SoftLink>
        <SoftLink type="button" onClick={() => navigate('/inventory')}>
          🎒 Інвентар
        </SoftLink>
      </LinkRow>

      <EmptyHint>
        Рамка видно на головній та в битвах. Безкоштовна «Проста» вже є.
      </EmptyHint>

      <ShopGrid>
        {sortFramesByRarity(framesCatalog).map((frame) => {
          const owned = player.ownedFrames.includes(frame.id);
          const equipped = player.equippedFrameId === frame.id;
          const accent = frameRarityColors[frame.rarity];
          return (
            <ShopCard
              key={frame.id}
              type="button"
              $accent={accent}
              $owned={owned}
              $equipped={equipped}
              onClick={() => {
                if (equipped) {
                  window.alert(`${frame.name} уже одягнена`);
                  return;
                }
                if (owned) {
                  window.alert(selectFrame(frame.id));
                  return;
                }
                if (frame.price === 0) {
                  window.alert(selectFrame(frame.id));
                  return;
                }
                setPendingFrame(frame);
              }}
            >
              <div className="emoji">
                <FramedAvatar
                  skinId={player.equippedSkinId}
                  frameId={frame.id}
                  size={56}
                />
              </div>
              <div className="title">{frame.name}</div>
              <div className="rarity">{frameRarityLabels[frame.rarity]}</div>
              <div className="price">
                {owned || frame.price === 0 ? (
                  'Є'
                ) : (
                  <CoinsBalance amount={frame.price} iconSize={14} />
                )}
              </div>
              <div className="status">
                {equipped
                  ? '✓ Одягнено'
                  : owned || frame.price === 0
                    ? 'Одягнути'
                    : 'Купити'}
              </div>
            </ShopCard>
          );
        })}
      </ShopGrid>

      {pendingFrame ? (
        <ModalBackdrop
          onClick={() => setPendingFrame(null)}
          role="presentation"
        >
          <ModalCard
            onClick={(event) => event.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="buy-frame-title"
          >
            <FramedAvatar
              skinId={player.equippedSkinId}
              frameId={pendingFrame.id}
              size={80}
            />
            <ModalTitle id="buy-frame-title">Купити рамку?</ModalTitle>
            <ModalText>
              «{pendingFrame.name}» ({frameRarityLabels[pendingFrame.rarity]})
            </ModalText>
            <ModalText>
              У тебе <CoinsBalance amount={player.coins} iconSize={14} />. Після
              покупки залишиться{' '}
              <CoinsBalance
                amount={Math.max(0, player.coins - pendingFrame.price)}
                iconSize={14}
              />
              .
            </ModalText>
            <ModalPrice>
              Ціна: <CoinsBalance amount={pendingFrame.price} iconSize={16} />
            </ModalPrice>
            <ModalActions>
              <ModalCancel type="button" onClick={() => setPendingFrame(null)}>
                Скасувати
              </ModalCancel>
              <ModalConfirm type="button" onClick={confirmBuy}>
                Купити
              </ModalConfirm>
            </ModalActions>
          </ModalCard>
        </ModalBackdrop>
      ) : null}
    </>
  );
}
