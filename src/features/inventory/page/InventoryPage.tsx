import { useNavigate } from 'react-router-dom';
import { usePlayer } from '../../../context/PlayerContext';
import {
  EmptyHint,
  PageSubtitle,
  PageTitle,
} from '../../shared/styled-components/Secondary.styles';
import { CoinsBalance } from '../../shop/components/CoinIcon';
import { FramedAvatar } from '../../shop/components/FramedAvatar';
import { SkinAvatar } from '../../shop/components/SkinAvatar';
import {
  CoinsPill,
  InventoryCard,
  InventoryGrid,
  LinkRow,
  ShopHeader,
  SoftLink,
} from '../../shop/styled-components/Shop.styles';
import {
  frameRarityColors,
  frameRarityLabels,
  framesCatalog,
  getFrameById,
} from '../../shop/utils/frames';
import {
  getSkinById,
  rarityColors,
  rarityLabels,
  skinsCatalog,
} from '../../shop/utils/skins';

export function InventoryPage() {
  const navigate = useNavigate();
  const { player, selectSkin, selectFrame } = usePlayer();
  const owned = skinsCatalog.filter((skin) =>
    player.ownedSkins.includes(skin.id),
  );
  const ownedFrames = framesCatalog.filter((frame) =>
    player.ownedFrames.includes(frame.id),
  );
  const equipped = getSkinById(player.equippedSkinId);
  const equippedFrame = getFrameById(player.equippedFrameId);

  return (
    <>
      <ShopHeader>
        <PageTitle>Інвентар</PageTitle>
        <CoinsPill>
          <CoinsBalance amount={player.coins} iconSize={18} />
        </CoinsPill>
      </ShopHeader>
      <PageSubtitle>
        Скін: {equipped.name}. Рамка: {equippedFrame.name}.
      </PageSubtitle>

      <LinkRow>
        <SoftLink type="button" onClick={() => navigate('/shop')}>
          🛒 Скіни
        </SoftLink>
        <SoftLink type="button" onClick={() => navigate('/shop/frames')}>
          🖼️ Рамки
        </SoftLink>
      </LinkRow>

      <PageSubtitle>Скіни</PageSubtitle>
      {owned.length === 0 ? (
        <EmptyHint>Поки порожньо. Купи скін у магазині.</EmptyHint>
      ) : (
        <InventoryGrid>
          {owned.map((skin) => {
            const isEquipped = player.equippedSkinId === skin.id;
            const accent = rarityColors[skin.rarity];
            return (
              <InventoryCard
                key={skin.id}
                type="button"
                $accent={accent}
                $equipped={isEquipped}
                onClick={() => {
                  if (isEquipped) {
                    window.alert(`${skin.name} уже одягнений.`);
                    return;
                  }
                  window.alert(selectSkin(skin.id));
                }}
              >
                <div className="emoji">
                  <SkinAvatar skinId={skin.id} size={64} />
                </div>
                <div className="title">{skin.name}</div>
                <div className="rarity">{rarityLabels[skin.rarity]}</div>
                <div className="action">
                  {isEquipped ? '✓ Одягнено' : 'Одягнути'}
                </div>
              </InventoryCard>
            );
          })}
        </InventoryGrid>
      )}

      <PageSubtitle>Рамки</PageSubtitle>
      <InventoryGrid>
        {ownedFrames.map((frame) => {
          const isEquipped = player.equippedFrameId === frame.id;
          const accent = frameRarityColors[frame.rarity];
          return (
            <InventoryCard
              key={frame.id}
              type="button"
              $accent={accent}
              $equipped={isEquipped}
              onClick={() => {
                if (isEquipped) {
                  window.alert(`${frame.name} уже одягнена.`);
                  return;
                }
                window.alert(selectFrame(frame.id));
              }}
            >
              <div className="emoji">
                <FramedAvatar
                  skinId={player.equippedSkinId}
                  frameId={frame.id}
                  size={64}
                />
              </div>
              <div className="title">{frame.name}</div>
              <div className="rarity">{frameRarityLabels[frame.rarity]}</div>
              <div className="action">
                {isEquipped ? '✓ Одягнено' : 'Одягнути'}
              </div>
            </InventoryCard>
          );
        })}
      </InventoryGrid>
    </>
  );
}
