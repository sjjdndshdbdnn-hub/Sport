import React from 'react';

export type SportsEmojiSection = 'coaches' | 'parents' | 'athletes';

interface SportEmojiItem {
  emoji: string;
  label: string;
  positionClass: string;
  sizeClass: string;
  animationClass: string;
  duration: string;
  delay: string;
  glowFilter: string;
}

const SECTION_EMOJIS: Record<SportsEmojiSection, SportEmojiItem[]> = {
  coaches: [
    {
      emoji: '🏸',
      label: 'Badminton racket',
      positionClass: 'top-3 left-[6%] sm:top-3.5 sm:left-[8%] lg:top-3.5 lg:left-[6%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-2',
      duration: '3.9s',
      delay: '0s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(59, 130, 246, 0.65))',
    },
    {
      emoji: '🏐',
      label: 'Volleyball',
      positionClass: 'top-3 left-1/2 -translate-x-1/2 sm:top-3.5 lg:top-3.5',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-5',
      duration: '4.4s',
      delay: '-1.1s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 14px rgba(250, 204, 21, 0.7))',
    },
    {
      emoji: '🏓',
      label: 'Table tennis paddle',
      positionClass: 'top-3 right-[6%] sm:top-3.5 sm:right-[8%] lg:top-3.5 lg:right-[6%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-1',
      duration: '4.7s',
      delay: '-2.3s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(255, 115, 94, 0.68))',
    },
    {
      emoji: '🏑',
      label: 'Field hockey stick',
      positionClass: 'bottom-2.5 left-[18%] sm:bottom-3 sm:left-[22%] lg:bottom-3 lg:left-[18%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-3',
      duration: '4.1s',
      delay: '-0.7s',
      glowFilter: 'saturate(1.35) brightness(1.14) drop-shadow(0 0 12px rgba(16, 185, 129, 0.65))',
    },
    {
      emoji: '🚴',
      label: 'Cyclist',
      positionClass: 'bottom-2.5 right-[18%] sm:bottom-3 sm:right-[22%] lg:bottom-3 lg:right-[18%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-4',
      duration: '5.0s',
      delay: '-1.8s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(249, 115, 22, 0.68))',
    },
  ],
  parents: [
    {
      emoji: '🏏',
      label: 'Cricket bat and ball',
      positionClass: 'top-3 left-[6%] sm:top-3.5 sm:left-[8%] lg:top-3.5 lg:left-[6%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-1',
      duration: '3.8s',
      delay: '0s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(255, 115, 94, 0.65))',
    },
    {
      emoji: '🏆',
      label: 'Trophy',
      positionClass: 'top-3 left-1/2 -translate-x-1/2 sm:top-3.5 lg:top-3.5',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-2',
      duration: '4.3s',
      delay: '-1.2s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 14px rgba(250, 204, 21, 0.7))',
    },
    {
      emoji: '⚽',
      label: 'Football',
      positionClass: 'top-3 right-[6%] sm:top-3.5 sm:right-[8%] lg:top-3.5 lg:right-[6%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-3',
      duration: '4.6s',
      delay: '-2.4s',
      glowFilter: 'saturate(1.3) brightness(1.15) drop-shadow(0 0 12px rgba(71, 120, 212, 0.65))',
    },
    {
      emoji: '🏀',
      label: 'Basketball',
      positionClass: 'bottom-2.5 left-[18%] sm:bottom-3 sm:left-[22%] lg:bottom-3 lg:left-[18%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-4',
      duration: '4.1s',
      delay: '-0.8s',
      glowFilter: 'saturate(1.35) brightness(1.14) drop-shadow(0 0 12px rgba(249, 115, 22, 0.68))',
    },
    {
      emoji: '🎾',
      label: 'Tennis ball',
      positionClass: 'bottom-2.5 right-[18%] sm:bottom-3 sm:right-[22%] lg:bottom-3 lg:right-[18%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-5',
      duration: '4.9s',
      delay: '-1.9s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(132, 204, 22, 0.68))',
    },
  ],
  athletes: [
    {
      emoji: '🏃',
      label: 'Runner',
      positionClass: 'top-3 left-[6%] sm:top-3.5 sm:left-[8%] lg:top-3.5 lg:left-[6%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-1',
      duration: '3.9s',
      delay: '-0.3s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(59, 130, 246, 0.65))',
    },
    {
      emoji: '🏋️',
      label: 'Weightlifter',
      positionClass: 'top-3 left-1/2 -translate-x-1/2 sm:top-3.5 lg:top-3.5',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-4',
      duration: '4.4s',
      delay: '-1.4s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(255, 115, 94, 0.68))',
    },
    {
      emoji: '🏊',
      label: 'Swimmer',
      positionClass: 'top-3 right-[6%] sm:top-3.5 sm:right-[8%] lg:top-3.5 lg:right-[6%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-3',
      duration: '4.7s',
      delay: '-2.2s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(14, 165, 233, 0.68))',
    },
    {
      emoji: '🧗',
      label: 'Climber',
      positionClass: 'bottom-2.5 left-[18%] sm:bottom-3 sm:left-[22%] lg:bottom-3 lg:left-[18%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-5',
      duration: '4.1s',
      delay: '-0.9s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(249, 115, 22, 0.68))',
    },
    {
      emoji: '🤺',
      label: 'Fencer',
      positionClass: 'bottom-2.5 right-[18%] sm:bottom-3 sm:right-[22%] lg:bottom-3 lg:right-[18%]',
      sizeClass: 'text-2xl sm:text-3xl lg:text-4xl',
      animationClass: 'animate-sport-emoji-2',
      duration: '5.0s',
      delay: '-1.8s',
      glowFilter: 'saturate(1.35) brightness(1.15) drop-shadow(0 0 12px rgba(23, 70, 162, 0.62))',
    },
  ],
};

interface SectionSportsEmojisProps {
  section: SportsEmojiSection;
}

export function SectionSportsEmojis({ section }: SectionSportsEmojisProps) {
  const emojis = SECTION_EMOJIS[section];

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-20"
    >
      {emojis.map((item) => (
        <span
          key={item.label}
          role="presentation"
          style={{
            animationDelay: item.delay,
            animationDuration: item.duration,
            filter: item.glowFilter,
          }}
          className={`absolute ${item.positionClass} ${item.sizeClass} ${item.animationClass} opacity-95 inline-block leading-none`}
        >
          {item.emoji}
        </span>
      ))}
    </div>
  );
}
