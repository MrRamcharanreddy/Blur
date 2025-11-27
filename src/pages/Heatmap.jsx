import React, { useState } from 'react';
import TacticalRadar from '../components/TacticalRadar';
import { Battery, SprayCan, Zap, ShieldAlert, Scan, Radar, Disc } from 'lucide-react';
import { useScanner } from '../context/ScannerContext';
import { useRadius } from '../context/RadiusContext';

const Heatmap = () => {
  const { pois, collectPoi, scanArea } = useScanner();
  const { radius } = useRadius();
  const [isScanning, setIsScanning] = useState(false);

  const handleDeepScan = () => {
    setIsScanning(true);
    scanArea();
    setTimeout(() => setIsScanning(false), 3000);
  };

  return (
    <div className="flex flex-col h-full p-4 pb-24 items-center justify-center min-h-[80vh]">
      {/* Radar Visualization */}
      <div className="relative w-72 h-72 border border-white/10 rounded-full flex items-center justify-center bg-black/40 mb-8">
        <TacticalRadar radius={radius} pois={pois} onCollect={collectPoi} />
      </div>

      {/* Status Text */}
      <div className="text-center space-y-2 mb-8">
        <h2 className="text-xl font-black italic text-white tracking-tighter animate-pulse">
          {isScanning ? 'ANALYZING FREQUENCIES...' : 'SCANNING SECTOR...'}
        </h2>
        <p className="text-sm text-[var(--text-muted)] max-w-[250px] mx-auto font-mono">
          {pois.length} Signals detected within {(radius / 1000).toFixed(1)}km radius.
        </p>
      </div>

      {/* Deep Scan Button */}
      <button
        onClick={handleDeepScan}
        disabled={isScanning}
        className={`
          px-8 py-4 rounded-xl font-bold border flex items-center gap-3 transition-all hover:scale-105 active:scale-95
          ${isScanning
            ? 'bg-[var(--neon-cyan)] text-black border-[var(--neon-cyan)] shadow-[0_0_20px_var(--neon-cyan)]'
            : 'bg-white/5 border-white/10 text-[var(--neon-cyan)] hover:bg-white/10'
          }
        `}
      >
        <Radar size={20} className={isScanning ? 'animate-spin' : ''} />
        {isScanning ? 'SCANNING...' : 'INITIATE DEEP SCAN'}
      </button>

      {/* Legend */}
      <div className="mt-12 flex gap-6 text-[10px] font-mono text-[var(--text-muted)]">
        <div className="flex items-center gap-2">
          <Battery size={14} className="text-[var(--neon-lime)]" /> SHARD
        </div>
        <div className="flex items-center gap-2">
          <SprayCan size={14} className="text-[var(--neon-fuchsia)]" /> DROP
        </div>
        <div className="flex items-center gap-2">
          <Disc size={14} className="text-[var(--primary)]" /> ROOM
        </div>
      </div>
    </div>
  );
};

export default Heatmap;


{/* Amplifier Node Panel */ }
<div className="glass-panel p-4 rounded-xl border-l-4 border-l-[var(--neon-lime)]">
  <div className="flex justify-between items-start mb-2">
    <div className="flex items-center gap-2">
      <Battery size={18} className="text-[var(--neon-lime)]" />
      <h3 className="font-bold text-sm text-white font-[var(--font-header)]">
        AMPLIFIER NODE
      </h3>
    </div>
    <div className="flex items-center gap-1 text-[10px] font-bold text-[var(--neon-lime)] animate-pulse">
      <Zap size={10} className="fill-current" />
      ACTIVE
    </div>
  </div>
  <div className="flex justify-between items-center bg-black/40 p-2 rounded mb-2">
    <span className="text-xs text-[var(--text-muted)]">Current Multiplier</span>
    <span className="text-xl font-black text-[var(--neon-lime)] font-[var(--font-header)]">
      2.0x
    </span>
  </div>
  <p className="text-[10px] text-[var(--text-muted)]">
    Hype generated in this zone is doubled for the next 14m 30s.
  </p>
</div>
      </div >
    </div >
  );
};

export default Heatmap;
