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
        title={`Oii En Alagu Pondatiyeee...${outerTitleEmoji}`}
        invitationText={`I Love You Bhuvaneswariii...${outerCaptionEmoji}`}
        buttonLabel={`Open Pannu Bhuvana Prachu...${openEmoji}`}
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
