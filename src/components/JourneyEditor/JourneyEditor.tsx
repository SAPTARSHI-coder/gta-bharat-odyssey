import React, { useRef, useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import ImageEditor, { type ImageEditorRef } from '@unlayer/react-image-editor';
import { useGame } from '../../context/GameContext';
import { sounds } from '../../utils/audio';
import type { Character } from '../../types';

interface TemplateOption {
  id: string;
  name: string;
  icon: string;
  path: string;
  description: string;
}

const TEMPLATES: TemplateOption[] = [
  {
    id: 'official-poster',
    name: 'Official GTA Travel Poster',
    icon: '🌟',
    path: '/assets/journey_poster_default.jpg',
    description: 'Split-world retro travel poster with custom operative stats',
  },
  {
    id: 'cover-art',
    name: 'Key Art Split Panoramic',
    icon: '✨',
    path: '/assets/hero_cover_art.jpg',
    description: 'Los Santos to Bharat cinematic game key visual',
  },
  {
    id: 'los-santos',
    name: 'Los Santos Beach Sunset',
    icon: '🌴',
    path: '/assets/los_santos_beach.jpg',
    description: 'Pacific Coast Hwy with red sports car & pier',
  },
  {
    id: 'portal',
    name: 'The Cosmic Portal',
    icon: '🌀',
    path: '/assets/portal_scene.jpg',
    description: 'Neon alleyway with swirling dimensional rift',
  },
  {
    id: 'mumbai',
    name: 'Mumbai Taj Palace',
    icon: '🏛️',
    path: '/assets/mumbai_taj_scene.jpg',
    description: 'Arabian Sea harbor with Taj Mahal Hotel & Gateway',
  },
  {
    id: 'delhi',
    name: 'New Delhi India Gate',
    icon: '🇮🇳',
    path: '/assets/delhi_india_gate.jpg',
    description: 'Kartavya Path with illuminated India Gate & taxis',
  },
  {
    id: 'kolkata',
    name: 'Kolkata Victoria Memorial',
    icon: '👑',
    path: '/assets/kolkata_victoria_memorial.jpg',
    description: 'Victoria Memorial lake reflection & Howrah Bridge',
  },
  {
    id: 'dream-meadow',
    name: 'The 8th Wonder: Moonlight Lovers',
    icon: '🌙',
    path: '/assets/dream_meadow_gta.jpg',
    description: 'Valley of Whispers · Under the full moon with fireflies · Priceless Sanctuary',
  },
  {
    id: 'great-wall',
    name: 'Great Wall of China (Wonder)',
    icon: '🇨🇳',
    path: '/assets/great_wall_gta.jpg',
    description: 'Badaling Ridge District · Beijing, China · $280K Bounty',
  },
  {
    id: 'christ-redeemer',
    name: 'Christ the Redeemer (Wonder)',
    icon: '🇧🇷',
    path: '/assets/christ_redeemer_gta.jpg',
    description: 'Corcovado Summit · Rio de Janeiro, Brazil · $195K Bounty',
  },
  {
    id: 'colosseum',
    name: 'The Colosseum (Wonder)',
    icon: '🇮🇹',
    path: '/assets/colosseum_gta.jpg',
    description: 'Gladiator Arena District · Rome, Italy · $320K Bounty',
  },
  {
    id: 'chichen-itza',
    name: 'Chichen Itza (Wonder)',
    icon: '🇲🇽',
    path: '/assets/chichen_itza_gta.jpg',
    description: 'Kukulcan Pyramid · Yucatan, Mexico · $160K Bounty',
  },
  {
    id: 'taj-mahal',
    name: 'Taj Mahal Eternal (Wonder)',
    icon: '🕌',
    path: '/assets/taj_mahal_gta.jpg',
    description: 'Eternal Shrine · Agra, India · $240K Bounty',
  },
  {
    id: 'machu-picchu',
    name: 'Machu Picchu (Wonder)',
    icon: '🇵🇪',
    path: '/assets/machu_picchu_gta.jpg',
    description: 'Lost Incan Citadel · Andes, Peru · $145K Bounty',
  },
  {
    id: 'petra',
    name: 'Petra Rose-Red City (Wonder)',
    icon: '🇯🇴',
    path: '/assets/petra_gta.jpg',
    description: 'Al-Khazneh Treasury · Ma\'an, Jordan · $210K Bounty',
  },
];

// Canvas-based poster customizer: stamps character details cleanly onto high-res base art
function createPersonalizedPoster(
  character: Character | null,
  baseImagePath: string = '/assets/journey_poster_default.jpg'
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 1200;
      canvas.height = img.naturalHeight || 1600;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(baseImagePath);
        return;
      }
      // 1. Draw base poster
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      // 2. Overlay personalized operative info if character exists
      if (character) {
        const w = canvas.width;
        const h = canvas.height;

        ctx.save();
        // Operative badge pill
        const badgeY = h * 0.44;
        const badgeW = Math.min(w * 0.52, 600);
        const badgeH = 78;
        const badgeX = (w - badgeW) / 2;

        ctx.fillStyle = 'rgba(5, 2, 15, 0.82)';
        ctx.strokeStyle = '#b347ff';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.roundRect(badgeX, badgeY, badgeW, badgeH, 14);
        ctx.fill();
        ctx.stroke();

        ctx.shadowColor = '#b347ff';
        ctx.shadowBlur = 20;

        ctx.fillStyle = '#ff9933';
        ctx.font = 'bold 16px "Orbitron", monospace, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('◈ OPERATIVE DOSSIER ◈', w / 2, badgeY + 28);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 28px Impact, sans-serif';
        ctx.letterSpacing = '2px';
        ctx.fillText(character.name.toUpperCase(), w / 2, badgeY + 60);

        // Stats ribbon above footer
        const statsY = h * 0.895;
        const statsW = w * 0.90;
        const statsH = 46;
        const statsX = (w - statsW) / 2;

        ctx.fillStyle = 'rgba(8, 0, 20, 0.88)';
        ctx.strokeStyle = '#ff6b35';
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.roundRect(statsX, statsY, statsW, statsH, 10);
        ctx.fill();
        ctx.stroke();

        ctx.shadowColor = '#ff6b35';
        ctx.shadowBlur = 12;
        ctx.font = 'bold 15px "Orbitron", monospace, sans-serif';
        ctx.fillStyle = '#00f5ff';
        ctx.textAlign = 'center';
        ctx.fillText(
          `CLASS: ${character.title.toUpperCase()}  |  DRIVING: ${character.stats.driving}  •  TECH: ${character.stats.tech}  •  STYLE: ${character.stats.style}`,
          w / 2,
          statsY + 29
        );

        ctx.restore();
      }

      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      resolve(baseImagePath);
    };
    img.src = baseImagePath;
  });
}

export type ForensicStampId = 'interpol' | 'top-secret' | 'bounty' | 'lspd-evidence' | 'cyber-decal' | 'redacted';

function applyStampToPoster(
  baseImageUrl: string,
  stampType: ForensicStampId
): Promise<string> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      const canvas = document.createElement('canvas');
      canvas.width = img.naturalWidth || 1200;
      canvas.height = img.naturalHeight || 1600;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(baseImageUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
      const w = canvas.width;
      const h = canvas.height;

      ctx.save();

      if (stampType === 'interpol') {
        // Red grunge rubber stamp, angled -12 deg at top right
        ctx.translate(w * 0.76, h * 0.18);
        ctx.rotate((-12 * Math.PI) / 180);

        ctx.strokeStyle = 'rgba(235, 30, 30, 0.92)';
        ctx.lineWidth = 6;
        ctx.strokeRect(-180, -50, 360, 100);

        ctx.strokeStyle = 'rgba(235, 30, 30, 0.6)';
        ctx.lineWidth = 2;
        ctx.strokeRect(-172, -42, 344, 84);

        ctx.fillStyle = 'rgba(235, 30, 30, 0.95)';
        ctx.font = 'bold 30px Impact, sans-serif';
        ctx.textAlign = 'center';
        ctx.letterSpacing = '3px';
        ctx.fillText('INTERPOL RED NOTICE', 0, -6);

        ctx.font = 'bold 15px "Orbitron", monospace, sans-serif';
        ctx.letterSpacing = '2px';
        ctx.fillText('WANTED // EXTRADITION IMMEDIATE', 0, 24);
      } else if (stampType === 'top-secret') {
        // Stencil top secret box, angled 14 deg at top left
        ctx.translate(w * 0.24, h * 0.16);
        ctx.rotate((14 * Math.PI) / 180);

        ctx.fillStyle = 'rgba(20, 0, 0, 0.8)';
        ctx.fillRect(-175, -48, 350, 96);

        ctx.strokeStyle = '#ff3333';
        ctx.lineWidth = 4;
        ctx.strokeRect(-175, -48, 350, 96);

        ctx.fillStyle = '#ff3333';
        ctx.font = 'bold 28px Impact, monospace, sans-serif';
        ctx.textAlign = 'center';
        ctx.letterSpacing = '3px';
        ctx.fillText('TOP SECRET // CLASSIFIED', 0, -4);

        ctx.font = 'bold 13px monospace, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.letterSpacing = '1px';
        ctx.fillText('LEVEL 5 CLEARANCE · DESTROY ON SIGHT', 0, 22);
      } else if (stampType === 'bounty') {
        // Luxury gold wanted seal in bottom left
        ctx.translate(w * 0.24, h * 0.78);
        ctx.rotate((-8 * Math.PI) / 180);

        ctx.beginPath();
        ctx.arc(0, 0, 90, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(10, 5, 0, 0.9)';
        ctx.fill();
        ctx.strokeStyle = '#ffd700';
        ctx.lineWidth = 5;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(0, 0, 80, 0, Math.PI * 2);
        ctx.strokeStyle = '#ff9900';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.fillStyle = '#ffd700';
        ctx.font = 'bold 14px "Orbitron", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('★ DEAD OR ALIVE ★', 0, -38);

        ctx.font = '900 32px Impact, sans-serif';
        ctx.fillStyle = '#ffffff';
        ctx.shadowColor = '#ffd700';
        ctx.shadowBlur = 15;
        ctx.fillText('$1,000,000', 0, 2);

        ctx.font = 'bold 15px monospace, sans-serif';
        ctx.fillStyle = '#ff9900';
        ctx.shadowBlur = 0;
        ctx.fillText('REWARD BOUNTY', 0, 32);
      } else if (stampType === 'lspd-evidence') {
        // Police evidence stamp with barcode
        ctx.translate(w * 0.76, h * 0.76);
        ctx.rotate((6 * Math.PI) / 180);

        ctx.fillStyle = 'rgba(5, 15, 35, 0.92)';
        ctx.fillRect(-160, -55, 320, 110);
        ctx.strokeStyle = '#00f5ff';
        ctx.lineWidth = 3;
        ctx.strokeRect(-160, -55, 320, 110);

        ctx.fillStyle = '#00f5ff';
        ctx.font = 'bold 18px "Orbitron", sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('LSPD EVIDENCE #9042-B', 0, -26);

        // Barcode lines
        ctx.fillStyle = '#ffffff';
        const barStartX = -130;
        const barW = [3, 1, 4, 2, 5, 1, 2, 4, 1, 3, 2, 5, 1, 3, 4, 2, 1, 5, 2, 3, 4, 1];
        let currX = barStartX;
        for (let b of barW) {
          ctx.fillRect(currX, -14, b, 32);
          currX += b + 4;
        }

        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px monospace';
        ctx.fillText('CHAIN OF CUSTODY VERIFIED', 0, 36);
      } else if (stampType === 'cyber-decal') {
        // Neon glitch decal
        ctx.translate(w * 0.5, h * 0.22);

        ctx.fillStyle = 'rgba(15, 0, 30, 0.9)';
        ctx.fillRect(-180, -35, 360, 70);
        ctx.strokeStyle = '#b347ff';
        ctx.lineWidth = 3;
        ctx.strokeRect(-180, -35, 360, 70);

        ctx.shadowColor = '#00f5ff';
        ctx.shadowBlur = 18;
        ctx.fillStyle = '#00f5ff';
        ctx.font = 'bold 24px "Orbitron", monospace, sans-serif';
        ctx.textAlign = 'center';
        ctx.fillText('◈ CYBERPUNK 2077 // BHARAT ◈', 0, -4);

        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ff007f';
        ctx.font = 'bold 12px monospace';
        ctx.fillText('QUANTUM GLITCH PROTOCOL · UNTRACEABLE', 0, 18);
      } else if (stampType === 'redacted') {
        // Sensor bar across upper middle
        const barY = h * 0.36;
        ctx.fillStyle = '#000000';
        ctx.fillRect(w * 0.15, barY - 26, w * 0.7, 52);

        ctx.fillStyle = '#ffffff';
        ctx.font = 'bold 20px monospace, sans-serif';
        ctx.textAlign = 'center';
        ctx.letterSpacing = '4px';
        ctx.fillText('[ REDACTED BY FEDERAL BUREAU ]', w / 2, barY + 7);
      }

      ctx.restore();
      resolve(canvas.toDataURL('image/png'));
    };
    img.onerror = () => {
      resolve(baseImageUrl);
    };
    img.src = baseImageUrl;
  });
}


const FORENSIC_STAMPS: { id: ForensicStampId; name: string; icon: string; badge: string; color: string }[] = [
  { id: 'interpol',      name: 'INTERPOL RED NOTICE', icon: '🚨', badge: 'EXTRADITION', color: '#ef4444' },
  { id: 'top-secret',    name: 'TOP SECRET // CLASSIFIED', icon: '📂', badge: 'LVL-5', color: '#f87171' },
  { id: 'bounty',        name: '$1M BOUNTY SEAL', icon: '💰', badge: 'DEAD / ALIVE', color: '#f59e0b' },
  { id: 'lspd-evidence', name: 'LSPD FORENSIC EVIDENCE', icon: '🚔', badge: 'LAB #9042', color: '#38bdf8' },
  { id: 'cyber-decal',   name: 'CYBERPUNK 2077 DECAL', icon: '⚡', badge: 'UNTRACEABLE', color: '#c084fc' },
  { id: 'redacted',      name: 'FEDERAL SENSOR BAR', icon: '👁️', badge: 'REDACTED', color: '#e2e8f0' },
];

export function JourneyEditor() {
  const { character, goToScene, setFinalPoster, selectedTemplateId: gameSelectedTemplateId } = useGame();
  const editorRef = useRef<ImageEditorRef>(null);
  const [selectedTemplateId, setSelectedTemplateId] = useState(gameSelectedTemplateId || 'official-poster');
  const [activeImageUrl, setActiveImageUrl] = useState<string>('/assets/journey_poster_default.jpg');
  const [isRendering, setIsRendering] = useState(false);
  const [stampFeedback, setStampFeedback] = useState<string | null>(null);

  // Sync if game context sets a new template (e.g. from 7 Wonders board)
  useEffect(() => {
    if (gameSelectedTemplateId) {
      setSelectedTemplateId(gameSelectedTemplateId);
    }
  }, [gameSelectedTemplateId]);

  // Generate personalized poster when template or character changes
  useEffect(() => {
    const selected = TEMPLATES.find(t => t.id === selectedTemplateId) || TEMPLATES[0];
    if (selected.id === 'official-poster') {
      setIsRendering(true);
      createPersonalizedPoster(character, selected.path).then((url) => {
        setActiveImageUrl(url);
        setIsRendering(false);
      });
    } else {
      setActiveImageUrl(selected.path);
    }
  }, [selectedTemplateId, character]);

  const handleApplyStamp = async (stampId: ForensicStampId, stampName: string) => {
    sounds.playStamp();
    setIsRendering(true);
    try {
      const stampedUrl = await applyStampToPoster(activeImageUrl, stampId);
      setActiveImageUrl(stampedUrl);
      setStampFeedback(`✓ STAMPED: ${stampName} burned onto evidence file!`);
      setTimeout(() => setStampFeedback(null), 4000);
    } finally {
      setIsRendering(false);
    }
  };

  const handleResetPoster = () => {
    sounds.playClick();
    const selected = TEMPLATES.find(t => t.id === selectedTemplateId) || TEMPLATES[0];
    if (selected.id === 'official-poster') {
      setIsRendering(true);
      createPersonalizedPoster(character, selected.path).then((url) => {
        setActiveImageUrl(url);
        setIsRendering(false);
      });
    } else {
      setActiveImageUrl(selected.path);
    }
    setStampFeedback('↺ Base artwork restored.');
    setTimeout(() => setStampFeedback(null), 3000);
  };

  const handleSave = useCallback(({ dataUrl }: { dataUrl: string; blob: Blob }) => {
    sounds.playCameraShutter();
    setFinalPoster(dataUrl);
    // Smooth scroll to final debrief section
    const finalSec = document.getElementById('section-final');
    if (finalSec) {
      finalSec.scrollIntoView({ behavior: 'smooth' });
    } else {
      goToScene('final');
    }
  }, [setFinalPoster, goToScene]);

  const handleSkip = useCallback(() => {
    const currentImg = editorRef.current?.editor?.getImage() || activeImageUrl;
    if (currentImg) setFinalPoster(currentImg);
    const finalSec = document.getElementById('section-final');
    if (finalSec) {
      finalSec.scrollIntoView({ behavior: 'smooth' });
    } else {
      goToScene('final');
    }
  }, [activeImageUrl, setFinalPoster, goToScene]);

  return (
    <div className="relative min-h-screen bg-black/85 backdrop-blur-md text-white flex flex-col justify-between select-none pt-20 pb-12 px-4 md:px-8">
      {/* Background Matrix */}
      <div
        className="absolute inset-0 z-0 opacity-15 pointer-events-none"
        style={{
          backgroundImage: 'linear-gradient(rgba(179,71,255,0.25) 1px, transparent 1px), linear-gradient(90deg, rgba(179,71,255,0.25) 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      {/* Header Banner */}
      <div className="relative z-10 text-center max-w-4xl mx-auto mb-6">
        <div className="hud-element text-purple-400 mb-1.5 font-bold tracking-[0.4em]">
          ★ BLACK MARKET CRIME LAB // UNLAYER MUGSHOT SUITE ★
        </div>
        <h2
          className="font-cinematic text-4xl sm:text-5xl md:text-6xl text-white tracking-wide leading-tight mb-2"
          style={{ textShadow: '0 0 35px rgba(179,71,255,0.7)' }}
        >
          FORGE YOUR FAKE ID & WANTED POSTER
        </h2>
        <p className="text-white/75 text-xs sm:text-sm font-game max-w-2xl mx-auto leading-relaxed">
          You pulled off international grand theft across two dimensions and seven world wonders.
          Now you need a street reputation or a bulletproof fake passport. Select your crime scene below,
          use the <strong>Unlayer Image Editor</strong> toolbar to crop out the getaway ride, tweak the contrast to foil facial recognition,
          and stamp your alias in bold lettering. Hit <strong>SAVE</strong> to lock the file before the feds raid the server.
        </p>
      </div>

      {/* Template Selector Rail */}
      <div className="relative z-10 max-w-5xl mx-auto w-full mb-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none justify-start md:justify-center">
          {TEMPLATES.map((tmpl) => {
            const isSelected = selectedTemplateId === tmpl.id;
            return (
              <button
                key={tmpl.id}
                onClick={() => setSelectedTemplateId(tmpl.id)}
                className={`px-3.5 py-2 rounded-lg font-game text-xs tracking-wider transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 border ${
                  isSelected
                    ? 'bg-purple-600 border-purple-300 text-white shadow-[0_0_20px_rgba(179,71,255,0.8)] font-bold scale-105'
                    : 'bg-black/60 border-white/15 text-white/70 hover:text-white hover:bg-white/10'
                }`}
              >
                <span className="text-base">{tmpl.icon}</span>
                <span>{tmpl.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Forensic Stamp & Decal Arsenal */}
      <div className="relative z-10 max-w-5xl mx-auto w-full mb-3 p-3 rounded-xl bg-black/75 border border-purple-500/30 backdrop-blur-md shadow-lg">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
          <div className="flex items-center gap-2">
            <span className="font-game text-xs font-bold text-amber-400 tracking-wider">
              ★ FORENSIC STAMP & DECAL ARSENAL:
            </span>
            <span className="text-[11px] font-game text-white/50 hidden md:inline">
              Click any stamp to burn it into the canvas, then fine-tune with the Unlayer toolbar!
            </span>
          </div>

          <button
            onClick={handleResetPoster}
            className="text-[11px] font-game text-white/50 hover:text-white px-2.5 py-0.5 rounded border border-white/10 hover:border-white/30 cursor-pointer transition-colors"
          >
            ↺ RESTORE CLEAN ART
          </button>
        </div>

        {/* Stamp Buttons */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          {FORENSIC_STAMPS.map((st) => (
            <button
              key={st.id}
              onClick={() => handleApplyStamp(st.id, st.name)}
              className="px-3 py-1.5 rounded-lg font-game text-xs transition-all cursor-pointer whitespace-nowrap flex items-center gap-2 bg-neutral-900/90 hover:bg-neutral-800 border border-white/15 hover:border-white/40 text-white hover:scale-105 active:scale-95 shadow-md"
              style={{ borderLeftColor: st.color, borderLeftWidth: '3px' }}
            >
              <span>{st.icon}</span>
              <span className="font-bold">{st.name}</span>
              <span className="text-[9px] px-1 py-0.5 rounded bg-white/10 text-white/70">
                {st.badge}
              </span>
            </button>
          ))}
        </div>

        {/* Dynamic Stamp Toast / Status */}
        {stampFeedback && (
          <motion.div
            initial={{ opacity: 0, y: -5 }}
            animate={{ opacity: 1, y: 0 }}
            className="mt-2 text-xs font-game text-emerald-400 font-bold flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/30 px-3 py-1 rounded"
          >
            <span>⚡</span>
            <span>{stampFeedback}</span>
          </motion.div>
        )}
      </div>

      {/* Main Unlayer Image Editor Viewport */}
      <div className="relative z-10 max-w-6xl mx-auto w-full flex-1 rounded-xl overflow-hidden border-2 border-purple-500/30 shadow-[0_0_50px_rgba(0,0,0,0.9)] bg-neutral-950 flex flex-col min-h-[660px]">
        {isRendering ? (
          <div className="flex-1 flex flex-col items-center justify-center min-h-[660px] text-center p-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
              className="w-12 h-12 border-4 border-purple-500 border-t-transparent rounded-full mb-4"
            />
            <div className="font-cinematic text-2xl text-white">FORGING FAKE IDENTIFICATION...</div>
            <div className="font-game text-xs text-white/50 mt-1">Encrypting biometric data and wiping police surveillance logs...</div>
          </div>
        ) : (
          <ImageEditor
            key={activeImageUrl}
            ref={editorRef}
            image={activeImageUrl}
            minHeight={660}
            style={{ flex: 1, minHeight: '660px' }}
            options={{
              theme: 'dark',
            }}
            onSave={handleSave}
            onCancel={handleSkip}
            onLoadError={() => console.warn('Poster load warning')}
            onError={(err: Error) => console.error('Editor runtime error:', err)}
          />
        )}
      </div>

      {/* Bottom Controls */}
      <div className="relative z-10 max-w-6xl mx-auto w-full mt-4 flex flex-wrap items-center justify-between gap-4 px-2">
        <div className="flex items-center gap-2 text-white/60 font-game text-xs">
          <span className="text-emerald-400 animate-pulse">●</span>
          <span>Click <strong>SAVE</strong> in the Unlayer toolbar to burn your mugshot to disk and cash out the heist.</span>
        </div>

        <button
          onClick={handleSkip}
          className="glass-panel px-6 py-2.5 font-game text-xs text-white/80 hover:text-white transition-colors cursor-pointer border border-white/20"
        >
          SCREW THE ARTWORK — SKIP TO FINAL DEBRIEF →
        </button>
      </div>
    </div>
  );
}
