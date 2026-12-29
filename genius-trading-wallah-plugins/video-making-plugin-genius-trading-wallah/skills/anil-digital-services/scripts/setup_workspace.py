#!/usr/bin/env python3
"""
Complete 6-Step Workspace Setup for the Hybrid Tech Video Editing Pipeline
(Remotion + Faster-Whisper + FFmpeg) optimized for 8GB RAM laptops.
"""

from __future__ import annotations

import argparse
import json
import os
import pathlib
import platform
import shutil
import subprocess
import sys

FOLDERS = [
    "assets/voiceover",
    "assets/screen-recordings",
    "assets/cutouts",
    "assets/sfx",
    "assets/broll",
    "skills/hybrid-tech-video-edit",
    "scripts",
    "remotion-studio/src/components",
    "remotion-studio/src/data",
    "remotion-studio/public",
    "out",
]

PACKAGE_JSON = {
    "name": "hybrid-tech-remotion-studio",
    "version": "1.0.0",
    "private": True,
    "scripts": {
        "dev": "remotion studio",
        "build": "remotion render YouTubeLong ../out/final.mp4",
        "build:shorts": "remotion render YouTubeShorts ../out/shorts.mp4",
        "typecheck": "tsc --noEmit",
    },
    "dependencies": {
        "@remotion/cli": "^4.0.0",
        "@remotion/google-fonts": "^4.0.0",
        "@remotion/transitions": "^4.0.0",
        "react": "^18.3.1",
        "react-dom": "^18.3.1",
        "remotion": "^4.0.0",
    },
    "devDependencies": {
        "@types/react": "^18.3.0",
        "@types/react-dom": "^18.3.0",
        "typescript": "^5.5.0",
    },
}

TSCONFIG_JSON = {
    "compilerOptions": {
        "target": "ES2022",
        "module": "ESNext",
        "moduleResolution": "bundler",
        "jsx": "react-jsx",
        "strict": True,
        "esModuleInterop": True,
        "skipLibCheck": True,
        "resolveJsonModule": True,
        "noEmit": True,
    },
    "include": ["src", "remotion.config.ts"],
}

REMOTION_CONFIG_TS = """import { Config } from '@remotion/cli/config';

Config.setVideoImageFormat('jpeg');
Config.setJpegQuality(80);
Config.setConcurrency(2);
Config.setOverwriteOutput(true);
"""

ROOT_TSX = """import React from 'react';
import { Composition } from 'remotion';
import { MainVideo } from './MainVideo';
import timeline from './data/timeline.json';

export const RemotionRoot: React.FC = () => {
  const duration = Math.max(90, timeline.totalDurationInFrames || 180);
  const fps = timeline.fps || 30;
  return (
    <>
      <Composition
        id="YouTubeLong"
        component={MainVideo}
        durationInFrames={duration}
        fps={fps}
        width={1920}
        height={1080}
        defaultProps={{ orientation: 'landscape' as const }}
      />
      <Composition
        id="YouTubeShorts"
        component={MainVideo}
        durationInFrames={duration}
        fps={fps}
        width={1080}
        height={1920}
        defaultProps={{ orientation: 'portrait' as const }}
      />
    </>
  );
};
"""

INDEX_TS = """import { registerRoot } from 'remotion';
import { RemotionRoot } from './Root';

registerRoot(RemotionRoot);
"""

COMPONENTS = {
    "ModeABackground.tsx": """import React from 'react';
import { AbsoluteFill } from 'remotion';

export const ModeABackground: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: 'linear-gradient(180deg, #F4F4F6 0%, #FFFFFF 60%, #ECEEF2 100%)',
      color: '#111111',
      fontFamily: 'Inter, Montserrat, sans-serif',
      overflow: 'hidden',
    }}
  >
    {children}
  </AbsoluteFill>
);
""",
    "ThreeLayerTypography.tsx": """import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const ThreeLayerTypography: React.FC<{
  bgKeyword: string;
  headline: string;
  connector?: string;
}> = ({ bgKeyword, headline, connector = 'powered by' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const pop = spring({ frame, fps, config: { damping: 14, stiffness: 160 } });
  const opacity = interpolate(frame, [0, 12], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', padding: '0 8%', textAlign: 'center' }}>
      <div style={{ position: 'absolute', fontSize: 180, fontWeight: 900, letterSpacing: -6, color: '#D8D8DC', opacity: 0.55, textTransform: 'uppercase', userSelect: 'none', whiteSpace: 'nowrap' }}>
        {bgKeyword}
      </div>
      <div style={{ position: 'relative', fontSize: 28, fontStyle: 'italic', fontFamily: 'Playfair Display, Georgia, serif', color: '#4B5563', opacity, marginBottom: 8 }}>
        {connector}
      </div>
      <div style={{ position: 'relative', fontSize: 64, fontWeight: 900, lineHeight: 1.08, color: '#111111', transform: `scale(${0.92 + 0.08 * pop})`, opacity }}>
        {headline}
      </div>
    </div>
  );
};
""",
    "GlossyIconTile.tsx": """import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const GlossyIconTile: React.FC<{ label: string; color?: string; delay?: number }> = ({
  label,
  color = '#2563EB',
  delay = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const scale = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 12, stiffness: 180 } });

  return (
    <div
      style={{
        width: 112,
        height: 112,
        borderRadius: 24,
        background: `linear-gradient(145deg, ${color}, #111827)`,
        boxShadow: '0 20px 35px rgba(17,17,17,0.18), inset 0 2px 6px rgba(255,255,255,0.45)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: '#FFFFFF',
        fontWeight: 800,
        fontSize: 22,
        transform: `scale(${scale})`,
      }}
    >
      {label}
    </div>
  );
};
""",
    "WorkflowNodes.tsx": """import React from 'react';
import { GlossyIconTile } from './GlossyIconTile';

export const WorkflowNodes: React.FC<{ steps?: string[] }> = ({ steps = ['Input', 'AI Engine', 'Output'] }) => (
  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', gap: 24 }}>
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 28 }}>
      {steps.map((step, i) => (
        <React.Fragment key={step}>
          <GlossyIconTile label={step} delay={i * 6} color={i === 1 ? '#F59E0B' : '#2563EB'} />
          {i < steps.length - 1 && <span style={{ fontSize: 36, fontWeight: 900, color: '#6B7280' }}>→</span>}
        </React.Fragment>
      ))}
    </div>
    <div style={{ display: 'flex', gap: 12, fontFamily: 'JetBrains Mono, monospace', fontSize: 16, fontWeight: 700, color: '#4B5563' }}>
      <span>TRACK: MG</span>
      <span>•</span>
      <span>V1</span>
      <span>•</span>
      <span>A1</span>
    </div>
  </div>
);
""",
    "PillCaptions.tsx": """import React from 'react';

interface WordCue {
  word: string;
  startFrame: number;
  endFrame: number;
}

export const PillCaptions: React.FC<{ words: WordCue[]; currentFrame: number; dark?: boolean }> = ({
  words,
  currentFrame,
  dark = false,
}) => {
  const activeIdx = words.findIndex((w) => currentFrame >= w.startFrame && currentFrame <= w.endFrame);
  if (activeIdx < 0) return null;
  const start = Math.max(0, activeIdx - 2);
  const slice = words.slice(start, start + 5);

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 64,
        left: '50%',
        transform: 'translateX(-50%)',
        display: 'flex',
        gap: 8,
        padding: '10px 20px',
        borderRadius: 999,
        background: dark ? 'rgba(15, 23, 42, 0.88)' : 'rgba(17, 17, 17, 0.9)',
        border: dark ? '1px solid #F5C542' : '1px solid rgba(255,255,255,0.16)',
        boxShadow: '0 10px 24px rgba(0,0,0,0.28)',
      }}
    >
      {slice.map((w, idx) => {
        const isCurrent = start + idx === activeIdx;
        return (
          <span
            key={`${w.startFrame}-${w.word}`}
            style={{
              fontSize: 28,
              fontWeight: isCurrent ? 900 : 600,
              color: isCurrent ? '#F5C542' : '#FFFFFF',
            }}
          >
            {w.word}
          </span>
        );
      })}
    </div>
  );
};
""",
    "ModeBBackground.tsx": """import React from 'react';
import { AbsoluteFill } from 'remotion';

export const ModeBBackground: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      background: 'radial-gradient(circle at 30% 20%, #13203E 0%, #0F172A 75%)',
      color: '#FFFFFF',
      fontFamily: 'Montserrat, Inter, sans-serif',
      overflow: 'hidden',
    }}
  >
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle, transparent 45%, rgba(0,0,0,0.62) 100%)',
        pointerEvents: 'none',
      }}
    />
    {children}
  </AbsoluteFill>
);
""",
    "CutoutPresenter.tsx": """import React from 'react';
import { Img, spring, staticFile, useCurrentFrame, useVideoConfig } from 'remotion';

export const CutoutPresenter: React.FC<{ pose?: string }> = ({ pose = 'pointing' }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slide = spring({ frame, fps, config: { damping: 14, stiffness: 150 } });

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 0,
        left: 36,
        transform: `translateY(${(1 - slide) * 140}px)`,
        filter: 'drop-shadow(0 16px 28px rgba(0,0,0,0.55))',
      }}
    >
      <Img
        src={staticFile(`cutouts/${pose}.png`)}
        onError={(e) => {
          (e.currentTarget as HTMLImageElement).style.display = 'none';
        }}
        style={{ height: 340, width: 'auto', objectFit: 'contain' }}
      />
    </div>
  );
};
""",
    "MiniScoreboardHUD.tsx": """import React from 'react';

export const MiniScoreboardHUD: React.FC<{ leftLabel?: string; rightLabel?: string; leftScore?: number; rightScore?: number }> = ({
  leftLabel = 'AI',
  rightLabel = 'MANUAL',
  leftScore = 0,
  rightScore = 0,
}) => (
  <div
    style={{
      position: 'absolute',
      top: 28,
      right: 32,
      display: 'flex',
      alignItems: 'center',
      gap: 14,
      padding: '10px 18px',
      borderRadius: 12,
      background: 'rgba(19, 32, 62, 0.92)',
      border: '2px solid #F5C542',
      fontFamily: 'JetBrains Mono, monospace',
      fontWeight: 700,
      fontSize: 20,
      color: '#FFFFFF',
    }}
  >
    <span>{leftLabel}</span>
    <span style={{ color: '#F5C542', fontSize: 24 }}>{leftScore} - {rightScore}</span>
    <span>{rightLabel}</span>
  </div>
);
""",
    "FullScoreboardFlip.tsx": """import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const FullScoreboardFlip: React.FC<{ title?: string; leftScore: number; rightScore: number }> = ({
  title = 'SCORE UPDATE',
  leftScore,
  rightScore,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const flip = spring({ frame, fps, config: { damping: 12, stiffness: 140 } });

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div style={{ fontSize: 24, fontFamily: 'JetBrains Mono, monospace', color: '#F5C542', letterSpacing: 4, marginBottom: 16 }}>
        {title}
      </div>
      <div
        style={{
          padding: '36px 64px',
          borderRadius: 24,
          background: '#13203E',
          border: '3px solid #F5C542',
          fontSize: 96,
          fontWeight: 900,
          transform: `rotateX(${(1 - flip) * 90}deg)`,
        }}
      >
        {leftScore} : {rightScore}
      </div>
    </div>
  );
};
""",
    "BriefTicketCard.tsx": """import React from 'react';

export const BriefTicketCard: React.FC<{ roundLabel?: string; summary: string }> = ({
  roundLabel = 'ROUND 01 / 03',
  summary,
}) => (
  <div
    style={{
      maxWidth: 820,
      margin: '0 auto',
      padding: '28px 36px',
      borderRadius: 18,
      background: 'rgba(19, 32, 62, 0.94)',
      border: '2px solid #F5C542',
      boxShadow: '0 24px 48px rgba(0,0,0,0.45)',
    }}
  >
    <div style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 18, color: '#F5C542', marginBottom: 10 }}>
      {roundLabel} · ||| || ||| ||||
    </div>
    <div style={{ fontSize: 38, fontWeight: 800, color: '#FFFFFF', lineHeight: 1.25 }}>{summary}</div>
  </div>
);
""",
    "SurgicalScreenZoom.tsx": """import React from 'react';
import { interpolate, OffthreadVideo, staticFile, useCurrentFrame } from 'remotion';

export const SurgicalScreenZoom: React.FC<{
  src?: string;
  caption?: string;
  badge?: string;
  timer?: string;
}> = ({ src, caption = 'LIVE BENCHMARK', badge = 'OUR TEST', timer = '~37 SEC' }) => {
  const frame = useCurrentFrame();
  const scale = interpolate(frame, [0, 90], [1.0, 1.12], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'relative', width: '82%', height: '68%', margin: '90px auto 0', borderRadius: 20, overflow: 'hidden', border: '3px solid #F5C542', background: '#0B1222' }}>
      {src ? (
        <OffthreadVideo src={staticFile(src)} style={{ width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${scale})` }} />
      ) : (
        <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '0 6%', textAlign: 'center', fontSize: 36, fontWeight: 800, color: '#F5C542', backdropFilter: 'blur(4px)', background: 'rgba(15,23,42,0.62)' }}>
          {caption}
        </div>
      )}
      <div style={{ position: 'absolute', top: 16, left: 16, padding: '6px 14px', borderRadius: 8, background: '#F5C542', color: '#0F172A', fontFamily: 'JetBrains Mono, monospace', fontWeight: 800 }}>
        {badge}
      </div>
      <div style={{ position: 'absolute', top: 16, right: 16, padding: '6px 14px', borderRadius: 8, background: 'rgba(15,23,42,0.9)', border: '1px solid #F5C542', color: '#FFFFFF', fontFamily: 'JetBrains Mono, monospace', fontWeight: 700 }}>
        {timer}
      </div>
    </div>
  );
};
""",
    "ComparisonProof.tsx": """import React from 'react';
import { interpolate, useCurrentFrame } from 'remotion';

export const ComparisonProof: React.FC<{ beforeLabel?: string; afterLabel?: string }> = ({
  beforeLabel = 'BEFORE',
  afterLabel = 'AFTER',
}) => {
  const frame = useCurrentFrame();
  const split = interpolate(frame, [0, 60], [20, 75], { extrapolateRight: 'clamp' });

  return (
    <div style={{ position: 'relative', width: '80%', height: '60%', margin: '100px auto 0', borderRadius: 20, border: '2px solid #F5C542', overflow: 'hidden', background: '#13203E' }}>
      <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 48px', fontSize: 38, fontWeight: 900 }}>
        <span style={{ color: '#DC2626' }}>{beforeLabel}</span>
        <span style={{ color: '#F5C542' }}>{afterLabel}</span>
      </div>
      <div style={{ position: 'absolute', top: 0, bottom: 0, left: `${split}%`, width: 4, background: '#F5C542', boxShadow: '0 0 18px #F5C542' }} />
    </div>
  );
};
""",
    "VerdictStamp.tsx": """import React from 'react';
import { spring, useCurrentFrame, useVideoConfig } from 'remotion';

export const VerdictStamp: React.FC<{ pass?: boolean; label?: string }> = ({
  pass = true,
  label,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slam = spring({ frame, fps, config: { damping: 10, stiffness: 220 } });
  const text = label || (pass ? 'PASS / SEND TO CLIENT' : 'FAIL / HUMAN NEEDED');
  const color = pass ? '#F5C542' : '#DC2626';

  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%' }}>
      <div
        style={{
          padding: '22px 44px',
          border: `6px solid ${color}`,
          borderRadius: 16,
          color,
          fontSize: 52,
          fontWeight: 900,
          letterSpacing: 3,
          transform: `rotate(-7deg) scale(${2.0 - slam})`,
          background: 'rgba(15, 23, 42, 0.92)',
          boxShadow: '0 24px 48px rgba(0,0,0,0.5)',
        }}
      >
        {text}
      </div>
    </div>
  );
};
""",
    "ProgressChecklist.tsx": """import React from 'react';

export const ProgressChecklist: React.FC<{ step?: number; total?: number; items?: string[] }> = ({
  step = 1,
  total = 5,
  items = [],
}) => (
  <div style={{ position: 'absolute', top: 28, left: 32, right: 320, display: 'flex', gap: 10 }}>
    {Array.from({ length: total }).map((_, idx) => {
      const num = idx + 1;
      const active = num <= step;
      return (
        <div
          key={num}
          style={{
            flex: 1,
            padding: '8px 12px',
            borderRadius: 10,
            background: active ? '#F5C542' : 'rgba(19, 32, 62, 0.85)',
            color: active ? '#0F172A' : '#94A3B8',
            fontFamily: 'JetBrains Mono, monospace',
            fontWeight: 800,
            fontSize: 16,
            textAlign: 'center',
          }}
        >
          {String(num).padStart(2, '0')}{items[idx] ? ` · ${items[idx]}` : ''}
        </div>
      );
    })}
  </div>
);
""",
}

MAIN_VIDEO_TSX = """import React from 'react';
import { AbsoluteFill, Audio, Sequence, staticFile, useCurrentFrame } from 'remotion';
import timeline from './data/timeline.json';
import { ModeABackground } from './components/ModeABackground';
import { ThreeLayerTypography } from './components/ThreeLayerTypography';
import { WorkflowNodes } from './components/WorkflowNodes';
import { PillCaptions } from './components/PillCaptions';
import { ModeBBackground } from './components/ModeBBackground';
import { SurgicalScreenZoom } from './components/SurgicalScreenZoom';
import { MiniScoreboardHUD } from './components/MiniScoreboardHUD';
import { FullScoreboardFlip } from './components/FullScoreboardFlip';
import { BriefTicketCard } from './components/BriefTicketCard';
import { ComparisonProof } from './components/ComparisonProof';
import { VerdictStamp } from './components/VerdictStamp';
import { ProgressChecklist } from './components/ProgressChecklist';
import { CutoutPresenter } from './components/CutoutPresenter';

interface SceneItem {
  id: string;
  mode: string;
  component?: string;
  cutoutPose?: string;
  sfx?: string;
  startFrame: number;
  endFrame: number;
  text: string;
  bgKeyword?: string;
}

export const MainVideo: React.FC<{ orientation?: 'landscape' | 'portrait' }> = () => {
  const frame = useCurrentFrame();
  const scenes = (timeline.scenes || []) as SceneItem[];

  return (
    <AbsoluteFill>
      {timeline.voiceoverFile ? (
        <Audio src={staticFile(`voiceover/${timeline.voiceoverFile}`)} />
      ) : null}

      {scenes.map((scene, idx) => {
        const dur = Math.max(15, scene.endFrame - scene.startFrame);
        const isModeB = scene.mode === 'B';
        return (
          <Sequence key={scene.id} from={scene.startFrame} durationInFrames={dur}>
            {scene.sfx ? (
              <Sequence durationInFrames={Math.min(45, dur)}>
                <Audio src={staticFile(`sfx/${scene.sfx}.mp3`)} volume={0.65} />
              </Sequence>
            ) : null}

            {isModeB ? (
              <ModeBBackground>
                <ProgressChecklist step={(idx % 5) + 1} total={5} />
                <MiniScoreboardHUD />
                {scene.component === 'VerdictStamp' ? (
                  <VerdictStamp />
                ) : scene.component === 'FullScoreboardFlip' ? (
                  <FullScoreboardFlip leftScore={idx} rightScore={0} />
                ) : scene.component === 'BriefTicketCard' ? (
                  <div style={{ display: 'flex', alignItems: 'center', height: '100%' }}>
                    <BriefTicketCard summary={scene.text} />
                  </div>
                ) : scene.component === 'ComparisonProof' ? (
                  <ComparisonProof />
                ) : (
                  <SurgicalScreenZoom caption={scene.text} />
                )}
                <CutoutPresenter pose={scene.cutoutPose || 'pointing'} />
                <PillCaptions words={timeline.words || []} currentFrame={frame} dark />
              </ModeBBackground>
            ) : (
              <ModeABackground>
                {scene.component === 'WorkflowNodes' ? (
                  <WorkflowNodes />
                ) : (
                  <ThreeLayerTypography bgKeyword={scene.bgKeyword || 'TECH'} headline={scene.text} />
                )}
                <PillCaptions words={timeline.words || []} currentFrame={frame} />
              </ModeABackground>
            )}
          </Sequence>
        );
      })}
    </AbsoluteFill>
  );
};
"""

STARTER_TIMELINE = {
    "fps": 30,
    "voiceoverFile": "",
    "totalDurationInFrames": 180,
    "words": [
        {"word": "Welcome", "startFrame": 0, "endFrame": 25},
        {"word": "to", "startFrame": 25, "endFrame": 40},
        {"word": "Hybrid", "startFrame": 40, "endFrame": 65},
        {"word": "Edit", "startFrame": 65, "endFrame": 90},
    ],
    "scenes": [
        {
            "id": "scene_01",
            "mode": "A",
            "component": "ThreeLayerTypography",
            "cutoutPose": "smiling",
            "sfx": "whoosh",
            "startFrame": 0,
            "endFrame": 90,
            "text": "Welcome to Hybrid Tech Video Edit",
            "bgKeyword": "HYBRID",
        },
        {
            "id": "scene_02",
            "mode": "B",
            "component": "VerdictStamp",
            "cutoutPose": "pointing",
            "sfx": "stamp_thud",
            "startFrame": 90,
            "endFrame": 180,
            "text": "READY TO RENDER",
            "bgKeyword": "VERDICT",
        },
    ],
}

ROOT_README = """# Hybrid Tech Video Editing Pipeline (Remotion + Faster-Whisper + FFmpeg)

Optimized for 8GB RAM Windows/Mac laptops (`concurrency: 2`, `jpegQuality: 80`, `int8` CPU transcription).

## 3-Step Daily Workflow
1. Drop your voiceover (`.mp3` / `.wav`) into `assets/voiceover/` (and screen recordings/cutouts/sfx in their `assets/` folders).
2. Run transcription to generate `remotion-studio/src/data/timeline.json`:
   ```bash
   python scripts/transcribe.py
   ```
3. Ask Antigravity:
   > *"Read `skills/hybrid-tech-video-edit/SKILL.md` and `timeline.json`, map every scene to Mode A or Mode B, and render the final video to `out/final.mp4`."*
"""


def check_and_install_tools(auto_install: bool) -> dict[str, str]:
    sysname = platform.system()
    results: dict[str, str] = {}

    def ver(cmd: list[str]) -> str:
        try:
            r = subprocess.run(cmd, capture_output=True, text=True, timeout=15)
            out = (r.stdout or r.stderr).strip().splitlines()
            return out[0] if r.returncode == 0 and out else "missing"
        except Exception:
            return "missing"

    checks = [
        ("node", ["node", "-v"], "OpenJS.NodeJS.LTS", "node"),
        ("npm", ["npm", "-v"], None, None),
        ("python", [sys.executable, "--version"], "Python.Python.3.12", "python"),
        ("pip", [sys.executable, "-m", "pip", "--version"], None, None),
        ("git", ["git", "--version"], "Git.Git", "git"),
        ("ffmpeg", ["ffmpeg", "-version"], "Gyan.FFmpeg", "ffmpeg"),
        ("ffprobe", ["ffprobe", "-version"], None, None),
        ("yt-dlp", ["yt-dlp", "--version"], "pip:yt-dlp", "pip:yt-dlp"),
        ("faster-whisper", [sys.executable, "-c", "import faster_whisper; print(faster_whisper.__version__)"], "pip:faster-whisper", "pip:faster-whisper"),
    ]
    for name, cmd, win_pkg, mac_pkg in checks:
        v = ver(cmd)
        if v == "missing" and auto_install:
            if win_pkg and win_pkg.startswith("pip:"):
                subprocess.run([sys.executable, "-m", "pip", "install", "-U", win_pkg.split(":", 1)[1]], check=False)
            elif sysname == "Windows" and win_pkg and shutil.which("winget"):
                subprocess.run(["winget", "install", "--id", win_pkg, "-e", "--silent"], check=False)
            elif sysname == "Darwin" and mac_pkg and shutil.which("brew"):
                subprocess.run(["brew", "install", mac_pkg], check=False)
            v = ver(cmd)
        results[name] = v
        print(f"[tool] {name}: {v}")
    return results


def link_assets_into_public(assets_dir: pathlib.Path, public_dir: pathlib.Path) -> None:
    for sub in ("voiceover", "screen-recordings", "cutouts", "sfx", "broll"):
        src = assets_dir / sub
        dst = public_dir / sub
        if dst.exists() or dst.is_symlink():
            continue
        try:
            dst.symlink_to(src, target_is_directory=True)
        except Exception:
            dst.mkdir(parents=True, exist_ok=True)


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--install-tools", action="store_true", help="Auto-install missing CLI/Python tools")
    ap.add_argument("--with-npm", action="store_true", help="Run npm install and npx tsc --noEmit")
    args = ap.parse_args()

    root = pathlib.Path(os.environ.get("PIPELINE_ROOT", pathlib.Path.cwd())).resolve()
    check_and_install_tools(args.install_tools)

    for rel in FOLDERS:
        (root / rel).mkdir(parents=True, exist_ok=True)

    skill_src = pathlib.Path(__file__).resolve().parent.parent
    shutil.copy2(skill_src / "SKILL.md", root / "skills" / "hybrid-tech-video-edit" / "SKILL.md")
    shutil.copy2(skill_src / "scripts" / "transcribe.py", root / "scripts" / "transcribe.py")

    rem = root / "remotion-studio"
    (rem / "package.json").write_text(json.dumps(PACKAGE_JSON, indent=2) + "\n", encoding="utf-8")
    (rem / "tsconfig.json").write_text(json.dumps(TSCONFIG_JSON, indent=2) + "\n", encoding="utf-8")
    (rem / "remotion.config.ts").write_text(REMOTION_CONFIG_TS, encoding="utf-8")
    (rem / "src" / "Root.tsx").write_text(ROOT_TSX, encoding="utf-8")
    (rem / "src" / "index.ts").write_text(INDEX_TS, encoding="utf-8")
    (rem / "src" / "MainVideo.tsx").write_text(MAIN_VIDEO_TSX, encoding="utf-8")
    (rem / "src" / "data" / "timeline.json").write_text(
        json.dumps(STARTER_TIMELINE, indent=2) + "\n", encoding="utf-8"
    )
    for cname, cbody in COMPONENTS.items():
        (rem / "src" / "components" / cname).write_text(cbody, encoding="utf-8")

    link_assets_into_public(root / "assets", rem / "public")
    (root / "README.md").write_text(ROOT_README, encoding="utf-8")

    if args.with_npm and shutil.which("npm"):
        subprocess.run(["npm", "install"], cwd=str(rem), check=True)
        subprocess.run(["npx", "tsc", "--noEmit"], cwd=str(rem), check=True)
        print("TypeScript check (npx tsc --noEmit) PASSED.")

    print(f"Scaffolded Hybrid Tech Video Pipeline cleanly at {root}")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
