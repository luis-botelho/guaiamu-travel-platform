import * as React from "react";
import type { MascotPose } from "@/lib/types";

interface GuaiamuMascotProps {
  pose?: MascotPose;
  size?: number;
  className?: string;
  animate?: boolean;
  label?: string;
}

/**
 * Guaiamu — Brand Mascot Character System
 * Original flat-vector cobalt-blue crab inspired by the reference artwork:
 * - Vibrant Guaiamu Blue (#0969DA) & Ocean highlights (#48C8F5)
 * - Thick Deep Navy outlines (#101F59)
 * - Clean white geometric shell accents (no extraneous lettering)
 * - 10 purposeful emotional poses & accessories
 */
export const GuaiamuMascot: React.FC<GuaiamuMascotProps> = ({
  pose = 'welcome',
  size = 88,
  className = '',
  animate = false,
  label,
}) => {
  const isConfused = pose === 'confused';
  const isRelaxing = pose === 'relaxing';
  const isCelebrating = pose === 'celebrating';
  const isSearching = pose === 'searching';
  const isNavigator = pose === 'navigator';
  const isExplorer = pose === 'explorer';
  const isTraveler = pose === 'traveler';
  const isSafety = pose === 'safety';
  const isLocalGuide = pose === 'local_guide';
  const isWelcome = pose === 'welcome';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 220 180"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${animate ? 'animate-guaiamu-float' : ''} ${className}`}
      role="img"
      aria-label={label ?? `Mascote Guaiamu (${pose})`}
    >
      {/* Subtle warm sand shadow */}
      <ellipse cx="110" cy="162" rx="68" ry="10" fill="#101F59" fillOpacity="0.09" />

      {/* Explorer / Traveler Backpack behind shell */}
      {(isExplorer || isTraveler) && (
        <g>
          <rect
            x="64"
            y="40"
            width="92"
            height="48"
            rx="16"
            fill={isExplorer ? '#38A878' : '#FF875C'}
            stroke="#101F59"
            strokeWidth="5"
          />
          <path
            d="M84 40V32C84 26 92 22 110 22C128 22 136 26 136 32V40"
            stroke="#101F59"
            strokeWidth="5"
            strokeLinecap="round"
          />
          <rect x="92" y="42" width="36" height="10" rx="4" fill="#FFF8E8" stroke="#101F59" strokeWidth="3.5" />
        </g>
      )}

      {/* Left walking legs (3 segmented legs matching reference silhouette) */}
      <g stroke="#101F59" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        {/* Back left */}
        <path d="M58 92L34 86L22 108L24 126" fill="none" />
        <path d="M56 96L36 90L24 114L32 118L44 100L58 103Z" fill="#0969DA" />
        <path d="M24 114L19 131L29 125L32 118Z" fill="#101F59" />

        {/* Mid left */}
        <path d="M56 105L34 109L25 136L35 140L44 118L60 113Z" fill="#0969DA" />
        <path d="M25 136L24 152L35 145L35 140Z" fill="#101F59" />

        {/* Front left */}
        <path d="M64 114L47 123L43 147L53 148L57 129L70 120Z" fill="#0969DA" />
        <path d="M43 147L46 160L54 152L53 148Z" fill="#101F59" />
      </g>

      {/* Right walking legs (3 segmented legs) */}
      <g stroke="#101F59" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        {/* Back right */}
        <path d="M162 92L184 86L196 114L188 118L176 100L162 103Z" fill="#0969DA" />
        <path d="M196 114L201 131L191 125L188 118Z" fill="#101F59" />

        {/* Mid right */}
        <path d="M164 105L186 109L195 136L185 140L176 118L160 113Z" fill="#0969DA" />
        <path d="M195 136L196 152L185 145L185 140Z" fill="#101F59" />

        {/* Front right */}
        <path d="M156 114L173 123L177 147L167 148L163 129L150 120Z" fill="#0969DA" />
        <path d="M177 147L174 160L166 152L167 148Z" fill="#101F59" />
      </g>

      {/* Antennae */}
      <g stroke="#101F59" strokeWidth="5.5" strokeLinecap="round">
        <path d={isConfused ? 'M95 56L84 36' : 'M96 58L90 40'} />
        <path d={isConfused ? 'M125 56L138 42' : 'M124 58L130 40'} />
      </g>

      {/* Main Carapace / Crab Body */}
      <path
        d="M52 94C52 67 78 52 110 52C142 52 168 67 168 94C168 117 143 130 110 130C77 130 52 117 52 94Z"
        fill="#0969DA"
        stroke="#101F59"
        strokeWidth="5.5"
      />

      {/* Top geometric shell sheen & white caiçara lines from reference */}
      <path
        d="M66 80C72 68 85 60 100 58"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.95"
      />
      <path
        d="M95 56L97 80H123L125 56"
        stroke="#FFFFFF"
        strokeWidth="3.5"
        strokeLinejoin="round"
        opacity="0.95"
      />
      <path
        d="M58 84L84 95L95 88"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />
      <path
        d="M162 84L136 95L125 88"
        stroke="#FFFFFF"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
        opacity="0.9"
      />

      {/* Safety vest overlay for Safety Guide */}
      {isSafety && (
        <g>
          <path
            d="M72 104C78 124 94 130 110 130C126 130 142 124 148 104H128C124 114 118 119 110 119C102 119 96 114 92 104H72Z"
            fill="#FF875C"
            stroke="#101F59"
            strokeWidth="4"
          />
          <line x1="78" y1="114" x2="92" y2="114" stroke="#FFF8E8" strokeWidth="3.5" strokeLinecap="round" />
          <line x1="128" y1="114" x2="142" y2="114" stroke="#FFF8E8" strokeWidth="3.5" strokeLinecap="round" />
        </g>
      )}

      {/* Expressive Facial Features */}
      {isRelaxing ? (
        // Happy relaxed closed eyes
        <g stroke="#101F59" strokeWidth="4.5" strokeLinecap="round">
          <path d="M82 91C86 96 93 96 97 91" />
          <path d="M123 91C127 96 134 96 138 91" />
        </g>
      ) : isCelebrating ? (
        // Joyful curved arcs
        <g stroke="#101F59" strokeWidth="4.5" strokeLinecap="round">
          <path d="M82 93C86 85 93 85 97 93" />
          <path d="M123 93C127 85 134 85 138 93" />
        </g>
      ) : (
        // Classic large expressive navy eyes with crisp white highlights
        <g>
          <ellipse cx="89" cy="89" rx="7.5" ry={isConfused ? 9 : 11} fill="#101F59" />
          <circle cx="86.5" cy="85" r="2.6" fill="#FFFFFF" />
          <ellipse cx="131" cy={isConfused ? 87 : 89} rx="7.5" ry={isConfused ? 11.5 : 11} fill="#101F59" />
          <circle cx="128.5" cy={isConfused ? 83 : 85} r="2.6" fill="#FFFFFF" />
        </g>
      )}

      {/* Traveler Straw/Explorer Cap */}
      {(isTraveler || isExplorer) && (
        <g>
          <path
            d="M84 55C90 42 130 42 136 55H84Z"
            fill="#FFF8E8"
            stroke="#101F59"
            strokeWidth="4"
          />
          <path d="M74 56H146" stroke="#101F59" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M88 52H132" stroke="#FF875C" strokeWidth="4" strokeLinecap="round" />
        </g>
      )}

      {/* Left Claw (smaller resting claw, or raised when celebrating) */}
      <g
        transform={
          isCelebrating
            ? 'translate(-8, -32) rotate(-18 66 122)'
            : isRelaxing
            ? 'translate(0, 6)'
            : ''
        }
      >
        <path
          d="M66 118C52 122 46 135 55 144C64 153 84 152 94 142C99 137 98 131 92 130L81 131L89 121C85 114 75 114 66 118Z"
          fill="#101F59"
          stroke="#101F59"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M55 130C53 136 57 142 66 144"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>

      {/* Right Major Claw (signature Guaiamu large raised claw — no extraneous letter!) */}
      <g
        className={isWelcome && animate ? 'animate-guaiamu-wave' : ''}
        transform={
          isCelebrating
            ? 'translate(6, -10) rotate(6 165 90)'
            : isLocalGuide
            ? 'translate(8, 2) rotate(10 160 80)'
            : isRelaxing
            ? 'translate(6, 10) rotate(12 160 80)'
            : ''
        }
      >
        {/* Arm segments */}
        <path
          d="M136 116L150 104L156 92"
          stroke="#101F59"
          strokeWidth="10"
          strokeLinecap="round"
        />
        <path
          d="M136 116L150 104L156 92"
          stroke="#0969DA"
          strokeWidth="5"
          strokeLinecap="round"
        />
        {/* Pincer */}
        <path
          d="M146 86C143 66 154 44 176 34C189 28 199 30 198 35C196 42 184 52 175 58C184 58 197 56 203 61C208 66 202 82 188 91C171 101 149 101 146 86Z"
          fill="#101F59"
          stroke="#101F59"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />
        {/* Clean white highlight along upper pincer */}
        <path
          d="M153 76C153 60 163 45 178 39"
          stroke="#FFFFFF"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <path
          d="M153 88C160 95 173 95 184 88"
          stroke="#48C8F5"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>

      {/* Boca desenhada por último: nunca recebe a raiz da garra por cima */}
      <g>
        <path
          d={
            isConfused
              ? 'M97 109C97 103 108 103 110 107C112 103 123 105 123 111'
              : 'M97 108C97 102 108 101 110 106C112 101 123 102 123 108C123 116 115 119 110 116C105 119 97 116 97 108Z'
          }
          fill={isConfused ? 'none' : '#0969DA'}
          stroke="#101F59"
          strokeWidth="4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {!isConfused && <line x1="110" y1="106" x2="110" y2="116" stroke="#101F59" strokeWidth="3.5" />}
      </g>

      {/* Pose-specific Props */}
      {isSearching && (
        <g transform="translate(12, 10)">
          <circle cx="132" cy="84" r="20" fill="#48C8F5" fillOpacity="0.22" stroke="#101F59" strokeWidth="5" />
          <path d="M123 76C126 72 131 70 136 72" stroke="#FFFFFF" strokeWidth="3" strokeLinecap="round" />
          <line x1="146" y1="99" x2="162" y2="115" stroke="#FF875C" strokeWidth="7" strokeLinecap="round" />
        </g>
      )}

      {isNavigator && (
        <g transform="translate(8, 12)">
          <circle cx="52" cy="116" r="17" fill="#FFF8E8" stroke="#101F59" strokeWidth="4" />
          <polygon points="52,104 56,116 52,128 48,116" fill="#FF875C" />
          <polygon points="52,104 56,116 48,116" fill="#0969DA" />
          <circle cx="52" cy="116" r="2.5" fill="#101F59" />
        </g>
      )}

      {isConfused && (
        <g>
          <text
            x="148"
            y="38"
            fill="#FF875C"
            stroke="#101F59"
            strokeWidth="1.2"
            fontSize="26"
            fontWeight="800"
            fontFamily="Plus Jakarta Sans, sans-serif"
          >
            ?
          </text>
        </g>
      )}

      {isCelebrating && (
        <g strokeLinecap="round" strokeWidth="3.5">
          <line x1="40" y1="42" x2="48" y2="50" stroke="#FF875C" />
          <line x1="176" y1="22" x2="170" y2="32" stroke="#48C8F5" />
          <line x1="110" y1="18" x2="110" y2="28" stroke="#38A878" />
        </g>
      )}

      {isSafety && (
        <g transform="translate(26, 98)">
          <circle cx="24" cy="24" r="15" fill="#FFF8E8" stroke="#101F59" strokeWidth="4" />
          <circle cx="24" cy="24" r="6" fill="#FFFFFF" stroke="#101F59" strokeWidth="3" />
          <path d="M24 9V18M24 30V39M9 24H18M30 24H39" stroke="#FF875C" strokeWidth="4.5" />
        </g>
      )}
    </svg>
  );
};

interface MascotCompanionCardProps {
  pose: MascotPose;
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: 'sand' | 'ocean' | 'white';
}

export const MascotCompanionCard: React.FC<MascotCompanionCardProps> = ({
  pose,
  title,
  message,
  actionLabel,
  onAction,
  tone = 'sand',
}) => {
  const bgClass =
    tone === 'sand'
      ? 'bg-[#FFF8E8] border-[#101F59]/10'
      : tone === 'ocean'
      ? 'bg-[#48C8F5]/12 border-[#0969DA]/20'
      : 'bg-white border-slate-200';

  return (
    <div
      className={`rounded-2xl border p-4 sm:p-5 flex items-center gap-4 ${bgClass}`}
    >
      <div className="shrink-0">
        <GuaiamuMascot pose={pose} size={74} animate />
      </div>
      <div className="min-w-0 flex-1">
        <p className="font-display font-bold text-[#101F59] text-sm sm:text-base leading-snug">
          {title}
        </p>
        <p className="text-sm text-[#101F59]/80 mt-1 leading-relaxed">{message}</p>
        {actionLabel && onAction && (
          <button
            type="button"
            onClick={onAction}
            className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-[#0969DA] hover:text-[#0756B5] transition-colors cursor-pointer min-h-[36px]"
          >
            {actionLabel} →
          </button>
        )}
      </div>
    </div>
  );
};
