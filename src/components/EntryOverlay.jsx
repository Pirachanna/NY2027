import React, { useCallback } from 'react';
import GiftBox from './GiftBox/GiftBox.jsx';

export default function EntryOverlay({
  leaving,
  onEnter,
  outerTitleEmoji = '😍',
  outerCaptionEmoji = '💕',
  openEmoji = '🥰',
  cardEmoji = '💖',
}) {
  const handleOpenComplete = useCallback(() => {
    onEnter();
  }, [onEnter]);

  return (
    <div
      className={`entry-overlay ${leaving ? 'leaving' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-label="Open gift box"
    >
      <GiftBox
        eyebrow=""
        title={`Oii En Alagu Chella Kuttiye..${outerTitleEmoji}`}
        invitationText={`I Love You Di En Alagiyeee...${outerCaptionEmoji}`}
        buttonLabel={`Open Pannu Prachu Bhuvana...${openEmoji}`}
        hintText=""
        untyingText=""
        openingText=""
        watchText=""
        sealMonogram="PB"
        sealLabel={`Surprise for you Bhuvaneswari...${cardEmoji}`}
        enableSound={false}
        showAtmosphere={true}
        fadeOutOnComplete={true}
        onOpenComplete={handleOpenComplete}
      />
    </div>
  );
}
