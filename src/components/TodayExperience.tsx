'use client';

import { motion } from 'motion/react';
import { Activity, ArrowRight, BookOpen, Brain, Check, CheckCircle2, Compass, Flame, Heart, Leaf, Pause, Sparkles, Sun, Target, X, type LucideIcon } from 'lucide-react';
import type { Habit, Reason, Status } from '@/lib/model';

const habitIcons: LucideIcon[] = [BookOpen, Leaf, Heart, Brain, Activity, Sparkles, Sun, Compass];
const colors = ['coral', 'mint', 'violet', 'gold', 'blue', 'pink', 'lime', 'sky'];
function visualFor(name: string) {
  const index = [...name].reduce((value, char) => (value * 31 + char.charCodeAt(0)) >>> 0, 7) % habitIcons.length;
  return { Icon: habitIcons[index], color: colors[index] };
}

export function TodayHero({ completion, done, missed, pending, level, balance, earned, streak, celebrate, reducedMotion, onRewards }: {
  completion: number | null; done: number; missed: number; pending: number; level: string; balance: number; earned: number; streak: number; celebrate: boolean; reducedMotion: boolean; onRewards: () => void;
}) {
  const particles = Array.from({ length: 22 }, (_, i) => ({ x: (i * 47) % 230 - 115, y: -(34 + (i * 29) % 94), rotate: (i * 73) % 300, delay: (i % 7) * .035, color: ['#ff8a3d', '#ffc857', '#ff65ad', '#9d8aff', '#3ddc97'][i % 5] }));
  const shownCompletion = completion === null ? '—' : String(completion);
  return <motion.section className="hero-grid" initial={reducedMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .55, ease: [.2, .8, .2, 1] }}>
    <motion.div className="hero-card premium-glass" style={{ transformStyle: 'preserve-3d' }} whileHover={reducedMotion ? undefined : { rotateX: -1.4, rotateY: 1.8, y: -3 }} transition={{ type: 'spring', stiffness: 230, damping: 19 }}>
      <div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/><div className="sunrise-sphere" aria-hidden="true"><i/><b/><span>✦</span></div>
      <span className="hero-kicker"><Sparkles size={14}/> YOUR DAILY RESET</span><h2>Small steps.<br/><em>Big somewhere.</em></h2><p>Build the habits that make room for the life you want.</p>
      <div className="hero-footer"><span><b>{streak}</b> {streak === 1 ? 'day' : 'days'} streak <Flame size={17}/></span><span className="hero-divider"/><span><b>{balance}</b> points <span className="coin">✦</span></span><button className="hero-cta" onClick={onRewards}>Your next adventure <ArrowRight size={16}/></button></div>
      {celebrate && !reducedMotion && <div className="confetti-layer" aria-hidden="true">{particles.map((p,i)=><motion.i key={i} style={{ left: '50%', top: '72%', background: p.color }} initial={{ opacity: 0, x: 0, y: 0, rotate: 0, scale: .35 }} animate={{ opacity: [0,1,1,0], x: p.x, y: p.y, rotate: p.rotate, scale: [0.4,1,1,.75] }} transition={{ duration: 1.15, delay: p.delay, ease: 'easeOut' }}/>)}</div>}
    </motion.div>
    <motion.div className="overview-card premium-glass" style={{ transformStyle: 'preserve-3d' }} whileHover={reducedMotion ? undefined : { rotateX: -1.2, rotateY: -1.4, y: -3 }} transition={{ type: 'spring', stiffness: 230, damping: 19 }}>
      <div className="card-head"><div><span className="eyebrow">TODAY AT A GLANCE</span><h3>Your momentum</h3></div><span className="round-icon warm"><Activity size={18}/></span></div>
      <div className="ring-wrap"><div className="progress-ring premium-ring" style={{ '--progress': `${(completion ?? 0) * 3.6}deg` } as React.CSSProperties}><div><motion.strong key={shownCompletion} initial={reducedMotion ? false : { opacity: .3, y: 7, scale: .88 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ type: 'spring', stiffness: 240, damping: 18 }}>{shownCompletion}{completion !== null && <small>%</small>}</motion.strong><span>{completion === null ? 'no habits yet' : 'complete'}</span></div></div><div className="ring-legend"><div><span className="legend-dot green"/><span>Done</span><b>{done}</b></div><div><span className="legend-dot red"/><span>Missed</span><b>{missed}</b></div><div><span className="legend-dot muted"/><span>To go</span><b>{pending}</b></div></div></div>
      <div className="overview-foot"><span>Level</span><b><span className="level-gem">✦</span> {level}</b><span className="next-level">{earned < 250 ? `${250-earned} pts to Consistent` : 'You’re building something.'}</span></div>
    </motion.div>
  </motion.section>;
}

export function TodayHabitRow({ habit, status, reason, note, paused, canEdit, delay, reducedMotion, onDone, onMiss }: {
  habit: Habit; status?: Status; reason?: Reason; note?: string; paused: boolean; canEdit: boolean; delay: number; reducedMotion: boolean; onDone: () => void; onMiss: () => void;
}) {
  const { Icon, color } = visualFor(habit.name);
  return <motion.article className={`habit-row premium-glass ${status === 'done' ? 'row-done' : ''} ${status === 'missed' ? 'row-missed' : ''}`} initial={reducedMotion ? false : { opacity: 0, y: 12, scale: .985 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: reducedMotion ? 0 : .38, delay: reducedMotion ? 0 : delay * .055, ease: [.2, .8, .2, 1] }} whileHover={reducedMotion ? undefined : { y: -2, rotateX: .7, scale: 1.008 }} style={{ transformStyle: 'preserve-3d' }}>
    <span className={`habit-art ${color}`}><Icon size={19}/></span><span className={`habit-mark ${status || ''}`}>{status === 'done' ? <Check size={19}/> : status === 'missed' ? <X size={18}/> : <span/>}</span>
    <div className="habit-copy"><div className="habit-name">{habit.name}{paused && <span className="paused-tag"><Pause size={11}/> Paused</span>}</div><p>{habit.description || 'One small step at a time.'}</p>{status === 'missed' && <span className="reason-label">{reason}{note ? ` · ${note}` : ''}</span>}</div>
    <div className="row-actions">{paused ? <span className="muted-caption">Rest day</span> : status === 'done' ? <button className="status-chip done-chip" disabled={!canEdit} onClick={onDone}><CheckCircle2 size={15}/> Done</button> : status === 'missed' ? <button className="status-chip miss-chip" disabled={!canEdit} onClick={onMiss}><X size={15}/> Missed</button> : <><button className="mark-btn done-btn" disabled={!canEdit} onClick={onDone}><Check size={16}/> Done</button><button className="mark-btn miss-btn" disabled={!canEdit} onClick={onMiss}><X size={16}/> Missed</button></>}</div>
  </motion.article>;
}
