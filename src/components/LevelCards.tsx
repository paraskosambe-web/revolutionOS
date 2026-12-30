import { Activity, CheckCircle2, Flame, Leaf, LockKeyhole, Sparkles, type LucideIcon } from 'lucide-react';

type LevelName = 'Starter' | 'Consistent' | 'Focused' | 'Unstoppable';
type Level = { name: LevelName; threshold: number; description: string; tone: string; icon: LucideIcon };

const levels: Level[] = [
  { name: 'Starter', threshold: 0, description: 'Every strong routine begins with a first step.', tone: 'starter', icon: Leaf },
  { name: 'Consistent', threshold: 250, description: 'You keep showing up and build steady momentum.', tone: 'bronze', icon: Activity },
  { name: 'Focused', threshold: 500, description: 'Your routines are becoming a lasting part of your days.', tone: 'silver', icon: Flame },
  { name: 'Unstoppable', threshold: 750, description: 'Your effort has grown into a rhythm you can rely on.', tone: 'gold', icon: Sparkles },
];

export default function LevelCards({ level, earned }: { level: string; earned: number }) {
  return <div className="level-steps" aria-label="Levels and lifetime points">
    {levels.map((item, index) => {
      const Icon = item.icon;
      const current = item.name === level;
      const unlocked = earned >= item.threshold;
      const next = levels[index + 1];
      const progress = current && next ? Math.min(100, Math.max(0, (earned - item.threshold) / (next.threshold - item.threshold) * 100)) : 0;
      const StatusIcon = unlocked ? CheckCircle2 : LockKeyhole;

      return <article className={`level-step level-${item.tone} ${unlocked ? 'unlocked' : 'locked'} ${current ? 'current' : ''}`} key={item.name} aria-label={`${item.name}: ${current ? 'your current level' : unlocked ? 'unlocked' : 'locked'}, ${item.threshold} lifetime points required`}>
        <div className="level-card-top">
          <span className="level-step-icon"><Icon size={19}/></span>
          <span className={`level-status ${current ? 'is-current' : ''}`}><StatusIcon size={12}/>{current ? 'Your level' : unlocked ? 'Unlocked' : 'Locked'}</span>
        </div>
        <b className="level-card-name">{item.name}</b>
        <p className="level-card-description">{item.description}</p>
        <small className="level-card-threshold">{item.threshold === 0 ? 'Starting level' : `${item.threshold.toLocaleString()} lifetime points`}</small>
        {current && next ? <div className="level-card-progress">
          <div className="level-card-progress-copy"><span>{earned.toLocaleString()} / {next.threshold.toLocaleString()} pts</span><span>to {next.name}</span></div>
          <div className="level-card-track"><i style={{ width: `${progress}%` }}/></div>
        </div> : current ? <div className="level-card-progress level-card-complete">Top level reached · {earned.toLocaleString()} lifetime points</div> : null}
      </article>;
    })}
  </div>;
}
