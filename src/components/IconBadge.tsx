import {
  BookOpen,
  BookOpenText,
  Brain,
  ChartLineUp,
  DeviceTablet,
  Ear,
  GameController,
  Heart,
  Lightbulb,
  PenNib,
  Plant,
  Target,
  Trophy,
} from '@phosphor-icons/react';
import { ACCENT_STYLES, type AccentTone, type FeatureItem, type PhoniverseBenefit } from '../data/content';

export function FeatureIconBadge({
  name,
  accent,
  size = 'md',
}: {
  name: FeatureItem['iconName'] | PhoniverseBenefit['iconName'];
  accent: AccentTone;
  size?: 'sm' | 'md' | 'lg';
}) {
  const tone = ACCENT_STYLES[accent];
  const dim = size === 'sm' ? 'w-9 h-9' : size === 'lg' ? 'w-12 h-12' : 'w-11 h-11';
  const iconPx = size === 'sm' ? 18 : size === 'lg' ? 24 : 21;
  const iconColor = accent === 'gold' ? 'text-[#1E2656]' : 'text-white';

  const renderIcon = () => {
    switch (name) {
      case 'pen':
        return <PenNib size={iconPx} weight="duotone" className={iconColor} />;
      case 'books':
      case 'book':
        return <BookOpenText size={iconPx} weight="duotone" className={iconColor} />;
      case 'bookOpen':
        return <BookOpen size={iconPx} weight="duotone" className={iconColor} />;
      case 'lightbulb':
        return <Lightbulb size={iconPx} weight="duotone" className={iconColor} />;
      case 'target':
        return <Target size={iconPx} weight="duotone" className={iconColor} />;
      case 'chart':
        return <ChartLineUp size={iconPx} weight="duotone" className={iconColor} />;
      case 'brain':
        return <Brain size={iconPx} weight="duotone" className={iconColor} />;
      case 'tablet':
        return <DeviceTablet size={iconPx} weight="duotone" className={iconColor} />;
      case 'trophy':
        return <Trophy size={iconPx} weight="duotone" className={iconColor} />;
      case 'plant':
        return <Plant size={iconPx} weight="duotone" className={iconColor} />;
      case 'ear':
        return <Ear size={iconPx} weight="duotone" className={iconColor} />;
      case 'gamepad':
        return <GameController size={iconPx} weight="duotone" className={iconColor} />;
      case 'heart':
        return <Heart size={iconPx} weight="duotone" className={iconColor} />;
    }
  };

  return (
    <div
      className={`${dim} ${tone.bg} rounded-2xl flex items-center justify-center shrink-0 shadow-[0_8px_18px_-6px_rgba(30,38,86,0.28)] ring-4 ${tone.ring}`}
    >
      {renderIcon()}
    </div>
  );
}
