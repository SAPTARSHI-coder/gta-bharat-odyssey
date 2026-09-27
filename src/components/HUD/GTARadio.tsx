import React, { useEffect, useState } from 'react';
import { radio, RADIO_STATIONS, RadioStationId, sounds } from '../../utils/audio';

export function GTARadio() {
  const [currentStation, setCurrentStation] = useState<RadioStationId>(radio.getStation());
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const unsub = radio.subscribe((st) => setCurrentStation(st));
    return unsub;
  }, []);

  const activeStationInfo = RADIO_STATIONS.find(s => s.id === currentStation);

  return (
    <div className="relative pointer-events-auto select-none">
      {/* Radio Tuner Trigger Button */}
      <button
        onClick={() => {
          sounds.playClick();
          setIsOpen(prev => !prev);
        }}
        title="GTA In-Car Radio Tuner (Web Audio Synthesizer)"
        className={`glass-panel px-2.5 py-1 flex items-center gap-2 border transition-all cursor-pointer ${
          currentStation !== 'off'
            ? 'border-amber-400 bg-amber-950/40 text-white shadow-[0_0_12px_rgba(255,191,0,0.4)]'
            : 'border-white/15 text-white/60 hover:text-white hover:border-white/30'
        }`}
      >
        <span className="text-xs">📻</span>

        {/* Animated Equalizer Waves when music is playing */}
        {currentStation !== 'off' ? (
          <div className="flex items-end gap-0.5 h-3.5">
            <span className="w-0.5 bg-amber-400 rounded-sm animate-pulse h-3" />
            <span className="w-0.5 bg-amber-300 rounded-sm animate-pulse h-2" style={{ animationDelay: '0.15s' }} />
            <span className="w-0.5 bg-amber-400 rounded-sm animate-pulse h-3.5" style={{ animationDelay: '0.3s' }} />
            <span className="w-0.5 bg-amber-300 rounded-sm animate-pulse h-1.5" style={{ animationDelay: '0.45s' }} />
          </div>
        ) : null}

        <div className="font-game text-[11px] font-bold tracking-wider hidden sm:inline-flex items-center gap-1.5">
          {currentStation !== 'off' && activeStationInfo ? (
            <>
              <span className="text-amber-400">{activeStationInfo.frequency}</span>
              <span className="text-white/80">{activeStationInfo.name}</span>
            </>
          ) : (
            <span className="text-white/50">RADIO: OFF</span>
          )}
        </div>
      </button>

      {/* Expandable GTA Radio Station Selector Modal / Dropdown */}
      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-40"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full mt-2 z-50 w-72 rounded-xl bg-black/95 border-2 border-amber-400/60 shadow-[0_0_35px_rgba(0,0,0,0.95)] backdrop-blur-xl p-3 flex flex-col gap-2">
            <div className="flex items-center justify-between pb-2 border-b border-white/10">
              <div className="font-cinematic text-xs tracking-widest text-amber-400">
                ★ GTA IN-CAR RADIO TUNER ★
              </div>
              <span className="text-[10px] font-game text-white/40">SYNTH ENGINE</span>
            </div>

            <div className="flex flex-col gap-1.5">
              {RADIO_STATIONS.map((station) => {
                const isCurrent = currentStation === station.id;
                return (
                  <button
                    key={station.id}
                    onClick={() => {
                      sounds.playClick();
                      radio.setStation(station.id);
                      setIsOpen(false);
                    }}
                    className={`p-2 rounded-lg text-left font-game text-xs transition-all flex items-center justify-between cursor-pointer border ${
                      isCurrent
                        ? 'border-amber-400 bg-amber-500/20 text-white shadow-[0_0_15px_rgba(255,191,0,0.5)]'
                        : 'border-white/5 hover:border-white/20 hover:bg-white/5 text-white/70'
                    }`}
                  >
                    <div>
                      <div className="font-bold flex items-center gap-1.5" style={{ color: station.accentColor }}>
                        <span>{station.frequency}</span>
                        <span>{station.name}</span>
                      </div>
                      <div className="text-[10px] text-white/40">{station.genre}</div>
                    </div>
                    {isCurrent && (
                      <span className="text-amber-400 text-xs animate-pulse">● LIVE</span>
                    )}
                  </button>
                );
              })}

              {/* Mute / Turn Off Radio */}
              <button
                onClick={() => {
                  sounds.playClick();
                  radio.setStation('off');
                  setIsOpen(false);
                }}
                className={`p-2 rounded-lg text-center font-game text-xs transition-all cursor-pointer border ${
                  currentStation === 'off'
                    ? 'border-red-500/60 bg-red-950/30 text-red-300 font-bold'
                    : 'border-white/10 hover:bg-white/5 text-white/50'
                }`}
              >
                MUTE / TURN OFF RADIO
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
