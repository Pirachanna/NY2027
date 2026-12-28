import React, { useCallback } from 'react';
import GiftBox from './GiftBox/GiftBox.jsx';

export default function EntryOverlay({ leaving, onEnter, openEmoji = '🥰', cardEmoji = '💖' }) {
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
        title=""
        invitationText=""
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
