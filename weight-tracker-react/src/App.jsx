import { useState, useEffect } from 'react';
import { MEAL_PLANS, BOOST_MESSAGES } from './data/plans';

const STORAGE_KEY = 'fittrack_dark_ui_v1';

const PACE_OPTIONS = {
  steady: { label: 'Steady (±300 kcal/day)', adj: 300 },
  moderate: { label: 'Moderate (±500 kcal/day)', adj: 500 },
  intense: { label: 'Intense (±750 kcal/day)', adj: 750 }
};

const EXERCISES = {
  loss: [
    {
      id: 'ex1',
      name: 'Bodyweight Squats',
      reps: '3×15',
      desc: 'Stand shoulder-width apart, sit hips back, drive through heels.',
      pose: 'squat'
    },
    {
      id: 'ex2',
      name: 'Push-Ups',
      reps: '3×12',
      desc: 'Hands under shoulders, lower chest with straight back, press up.',
      pose: 'pushup'
    }
  ],
  gain: [
    {
      id: 'ex1',
      name: 'Goblet / Barbell Squats',
      reps: '4×10',
      desc: 'Keep chest tall, lower below parallel, drive up explosively.',
      pose: 'squat'
    },
    {
      id: 'ex2',
      name: 'Push-Ups / Bench Press',
      reps: '4×10',
      desc: 'Control the descent for 2 seconds, press up powerfully.',
      pose: 'pushup'
    }
  ]
};

const TASK_BOOSTS = {
  m1: 'Great start! Fueling your morning right sets the tone for the day!',
  m2: 'Midday fuel locked in! Keep that energy steady!',
  m3: 'Smart snacking! You are staying right on track!',
  m4: 'Nourishing dinner done! Awesome discipline today!',
  w_main: 'Workout crushed! Your body thanks you for showing up!'
};

function PoseIcon({ type }) {
  if (type === 'squat') {
    return (
      <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="6" r="2.5" fill="#3b82f6" />
        <path d="M16 9 L14 17 L19 17 L18 26 M14 17 L11 26" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M15 12 L22 12" stroke="#22c55e" strokeWidth="2.5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg width="48" height="48" viewBox="0 0 32 32" fill="none">
      <circle cx="24" cy="14" r="2.5" fill="#3b82f6" />
      <path d="M6 23 L22 16 L24 23" stroke="#3b82f6" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M5 24 L27 24" stroke="#22c55e" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function WeightTrendChart({ points }) {
  if (!points || points.length === 0) return null;
  const w = 720;
  const h = 150;
  const padX = 48;
  const padY = 32;

  const vals = points.map((p) => p.weight);
  const minV = Math.min(...vals) - 0.5;
  const maxV = Math.max(...vals) + 0.5;
  const span = maxV - minV || 1;

  const coords = points.map((p, i) => {
    const x = points.length === 1 ? w / 2 : padX + (i / (points.length - 1)) * (w - padX * 2);
    const y = padY + ((maxV - p.weight) / span) * (h - padY * 2);
    return { x, y, label: p.weight };
  });

  const polyline = coords.map((c) => `${c.x},${c.y}`).join(' ');

  return (
    <svg viewBox={`0 0 ${w} ${h}`} style={{ width: '100%', height: 'auto', display: 'block' }}>
      {coords.length > 1 && (
        <polyline fill="none" stroke="#3b82f6" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" points={polyline} />
      )}
      {coords.map((c, idx) => (
        <g key={idx}>
          <circle cx={c.x} cy={c.y} r="5.5" fill="#3b82f6" />
          <text x={c.x} y={c.y - 12} textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="600">
            {c.label}
          </text>
        </g>
      ))}
    </svg>
  );
}

export default function App() {
  const [unit, setUnit] = useState('kg');
  const [diet, setDiet] = useState('veg');
  const [goalType, setGoalType] = useState('loss');
  const [pace, setPace] = useState('moderate');
  const [curWeight, setCurWeight] = useState('80');
  const [tgtWeight, setTgtWeight] = useState('72');

  const [day, setDay] = useState(1);
  const [doneMap, setDoneMap] = useState({});
  const [checkinWeight, setCheckinWeight] = useState('80.0');
  const [trend, setTrend] = useState([
    { day: 1, weight: 80 },
    { day: 2, weight: 79.8 },
    { day: 3, weight: 79.5 }
  ]);
  const [boostToast, setBoostToast] = useState('');
  const [showCongrats, setShowCongrats] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed.curWeight) setCurWeight(parsed.curWeight);
        if (parsed.tgtWeight) setTgtWeight(parsed.tgtWeight);
        if (parsed.trend) setTrend(parsed.trend);
      } catch {
        // ignore
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ curWeight, tgtWeight, trend }));
  }, [curWeight, tgtWeight, trend]);

  const curNum = parseFloat(curWeight) || 0;
  const tgtNum = parseFloat(tgtWeight) || 0;
  const diff = Math.abs(curNum - tgtNum);
  const diffKg = unit === 'lbs' ? diff * 0.453592 : diff;
  const adj = PACE_OPTIONS[pace].adj;
  const estDays = Math.min(180, Math.max(1, Math.round((diffKg * 7700) / adj)));
  const dailyCal = Math.max(1200, goalType === 'loss' ? 2250 - adj : 2250 + adj);

  const projDate = new Date();
  projDate.setDate(projDate.getDate() + estDays);
  const projDateStr = projDate.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });

  const meals = MEAL_PLANS[goalType][diet];
  const workoutTask = {
    id: 'w_main',
    slot: 'Workout (40 min)',
    meta: goalType === 'loss' ? '~340 kcal burned' : '~260 kcal · hypertrophy',
    name: goalType === 'loss' ? 'Brisk Walk + Bodyweight Squats & Plank' : 'Strength Training + Compound Lifts'
  };

  const allTaskIds = [...meals.map((m) => m.id), workoutTask.id];
  const doneCount = allTaskIds.filter((id) => doneMap[id]).length;
  const pct = Math.round((doneCount / allTaskIds.length) * 100);

  const toggleTask = (id) => {
    setDoneMap((prev) => {
      const next = { ...prev, [id]: !prev[id] };
      const nextDone = allTaskIds.filter((tid) => next[tid]).length;
      if (next[id]) {
        const msg = TASK_BOOSTS[id] || BOOST_MESSAGES[nextDone % BOOST_MESSAGES.length];
        setBoostToast(msg);
        setTimeout(() => setBoostToast(''), 3000);
        if (nextDone === allTaskIds.length) {
          setShowCongrats(true);
        }
      }
      return next;
    });
  };

  const handleLogToday = () => {
    const val = parseFloat(checkinWeight);
    if (isNaN(val)) return;
    setTrend((prev) => [...prev.slice(-6), { day, weight: val }]);
    setCurWeight(String(val));
  };

  const nextDay = () => {
    setDay((d) => d + 1);
    setDoneMap({});
    setBoostToast('');
    setShowCongrats(false);
  };

  return (
    <div className="container">
      {/* Header */}
      <header className="header">
        <div className="brand">
          <span className="brand-badge">WT</span>
          <div>
            <h1>Weight Tracker</h1>
            <p className="subtitle">Interactive prototype · Max 6-month (180-day) plan · Visual workout guide</p>
          </div>
        </div>
        <div className="header-controls">
          <div className="toggle-group">
            <button className={unit === 'kg' ? 'active' : ''} onClick={() => setUnit('kg')}>kg</button>
            <button className={unit === 'lbs' ? 'active' : ''} onClick={() => setUnit('lbs')}>lbs</button>
          </div>
          <div className="toggle-group">
            <button className={diet === 'veg' ? 'active' : ''} onClick={() => setDiet('veg')}>Veg</button>
            <button className={diet === 'non-veg' ? 'active' : ''} onClick={() => setDiet('non-veg')}>Non-Veg</button>
          </div>
        </div>
      </header>

      {boostToast && <div className="toast-boost">⚡ {boostToast}</div>}

      {/* 1. Weight & Goal Setup */}
      <section className="card">
        <div className="card-top">
          <h2>1. Your Weight &amp; Goal Setup</h2>
          <div className="toggle-group">
            <button className={goalType === 'loss' ? 'active' : ''} onClick={() => setGoalType('loss')}>Weight Loss</button>
            <button className={goalType === 'gain' ? 'active' : ''} onClick={() => setGoalType('gain')}>Weight Gain</button>
          </div>
        </div>

        <div className="inputs-row">
          <div className="form-group">
            <label>Current Weight ({unit})</label>
            <input type="number" step="0.1" value={curWeight} onChange={(e) => { setCurWeight(e.target.value); setCheckinWeight(e.target.value); }} />
          </div>
          <div className="form-group">
            <label>Target Weight ({unit})</label>
            <input type="number" step="0.1" value={tgtWeight} onChange={(e) => setTgtWeight(e.target.value)} />
          </div>
          <div className="form-group">
            <label>Daily Pace</label>
            <select value={pace} onChange={(e) => setPace(e.target.value)}>
              <option value="steady">Steady (±300 kcal/day)</option>
              <option value="moderate">Moderate (±500 kcal/day)</option>
              <option value="intense">Intense (±750 kcal/day)</option>
            </select>
          </div>
        </div>

        <div className="stats-grid-2x2">
          <div className="stat-box">
            <div className="stat-label">{goalType === 'loss' ? 'To Lose' : 'To Gain'}</div>
            <div className="stat-value">{diff.toFixed(1)} {unit}</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Estimated Days (Max 6 mo)</div>
            <div className="stat-value blue">{estDays} days</div>
            <div className="subtitle">Max 180 days (6 months)</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Daily Calorie Target</div>
            <div className="stat-value">{dailyCal.toLocaleString()} kcal</div>
          </div>
          <div className="stat-box">
            <div className="stat-label">Projected Finish</div>
            <div className="stat-value">{projDateStr}</div>
          </div>
        </div>
      </section>

      {/* 2. Today's Food & Workout Tasks */}
      <section className="card">
        <div className="card-top">
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <h2>2. Today&apos;s Food &amp; Workout Tasks</h2>
              <span className="pill">Day {day}</span>
            </div>
            <p className="subtitle">Tap any task to mark <strong>Done</strong> and get your next-task boost</p>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
            <button className="icon-btn" onClick={() => setDay((d) => Math.max(1, d - 1))}>←</button>
            <button className="icon-btn" onClick={nextDay}>→</button>
            <span className="pill">{doneCount} / {allTaskIds.length} Done ({pct}%)</span>
          </div>
        </div>

        <div className="progress-track">
          <div className="progress-fill" style={{ width: `${pct}%` }} />
        </div>

        {doneCount === allTaskIds.length && (
          <div className="toast-boost" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: '0.85rem' }}>
            <span>🎉 Day {day} finished! Ready for Day {day + 1}?</span>
            <button className="btn-primary" onClick={nextDay}>Next Day →</button>
          </div>
        )}

        <div className="section-kicker">DAILY FOODS</div>
        <div className="task-list">
          {meals.map((m) => {
            const isDone = !!doneMap[m.id];
            return (
              <div key={m.id} className={`task-item ${isDone ? 'done' : ''}`}>
                <div>
                  <div className="task-meta">
                    <strong>{m.slot}</strong> · {m.calories} kcal · {m.macros.split('·')[0]}
                  </div>
                  <div className="task-name">{m.name}</div>
                  {isDone && <div className="subtitle" style={{ color: '#60a5fa', marginTop: '0.2rem' }}>⚡ {TASK_BOOSTS[m.id]}</div>}
                </div>
                <button className={`status-btn ${isDone ? 'is-done' : ''}`} onClick={() => toggleTask(m.id)}>
                  {isDone ? 'Done ✓' : 'Not Done'}
                </button>
              </div>
            );
          })}
        </div>

        <div className="section-kicker">DAILY WORKOUT &amp; VISUAL GUIDE</div>
        <div className="task-list">
          <div className={`task-item ${doneMap[workoutTask.id] ? 'done' : ''}`}>
            <div>
              <div className="task-meta">
                <strong>{workoutTask.slot}</strong> · {workoutTask.meta}
              </div>
              <div className="task-name">{workoutTask.name}</div>
              {doneMap[workoutTask.id] && (
                <div className="subtitle" style={{ color: '#60a5fa', marginTop: '0.2rem' }}>⚡ {TASK_BOOSTS[workoutTask.id]}</div>
              )}
            </div>
            <button
              className={`status-btn ${doneMap[workoutTask.id] ? 'is-done' : ''}`}
              onClick={() => toggleTask(workoutTask.id)}
            >
              {doneMap[workoutTask.id] ? 'Done ✓' : 'Not Done'}
            </button>
          </div>

          {EXERCISES[goalType].map((ex) => (
            <div key={ex.id} className="exercise-card">
              <div className="pose-box">
                <PoseIcon type={ex.pose} />
              </div>
              <div>
                <div className="task-name">
                  {ex.name}
                  <span className="reps-amber">{ex.reps}</span>
                </div>
                <div className="subtitle">{ex.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Daily Weight Check-In */}
      <section className="card">
        <div className="card-top">
          <h2>3. Daily Weight Check-In</h2>
          <span style={{ color: '#3b82f6', fontSize: '0.82rem', fontWeight: 600 }}>
            Day {day} of {estDays}
          </span>
        </div>
        <div className="checkin-row">
          <input type="number" step="0.1" value={checkinWeight} onChange={(e) => setCheckinWeight(e.target.value)} />
          <button className="btn-primary" onClick={handleLogToday}>Log Today</button>
        </div>
        <p className="subtitle" style={{ marginTop: '0.6rem' }}>
          Log your weight each morning to update your days remaining.
        </p>
      </section>

      {/* Weight Trend */}
      <section className="card">
        <div className="card-top">
          <h2>Weight Trend</h2>
          <span className="subtitle">Recent check-ins</span>
        </div>
        <WeightTrendChart points={trend} />
      </section>

      {/* Day Completion Congrats Modal */}
      {showCongrats && (
        <div className="modal-backdrop" onClick={() => setShowCongrats(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h2>🎉 Congratulations!</h2>
            <p className="subtitle" style={{ margin: '0.5rem 0 1.25rem' }}>
              You completed all {allTaskIds.length} tasks for Day {day}! Ready for the next day?
            </p>
            <div style={{ display: 'flex', gap: '0.75rem', justifyContent: 'flex-end' }}>
              <button className="status-btn" onClick={() => setShowCongrats(false)}>Stay on Today</button>
              <button className="btn-primary" onClick={nextDay}>See Next Day →</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
