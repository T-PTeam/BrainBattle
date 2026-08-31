import { FrameDecorSvg } from './FrameDecorSvg';
import { SkinAvatar } from './SkinAvatar';
import {
  FrameAvatarCircle,
  FrameDecorLayer,
  FrameShell,
} from '../styled-components/Frame.styles';
import { getFrameById } from '../utils/frames';

interface FramedAvatarProps {
  skinId: string;
  frameId?: string;
  size?: number;
}

export function FramedAvatar({
  skinId,
  frameId = 'basic',
  size = 48,
}: FramedAvatarProps) {
  const frame = getFrameById(frameId);

  return (
    <FrameShell $size={size} $glow={frame.glow} $rarity={frame.rarity}>
      <FrameDecorLayer>
        <FrameDecorSvg
          decor={frame.decor}
          accent={frame.accent}
          border={frame.border}
        />
      </FrameDecorLayer>
      <FrameAvatarCircle $size={size} $ring={frame.ring} $border={frame.border}>
        <SkinAvatar skinId={skinId} size={size - 6} framed />
      </FrameAvatarCircle>
    </FrameShell>
  );
}
