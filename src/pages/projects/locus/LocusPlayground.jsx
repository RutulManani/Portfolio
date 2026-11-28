import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import './LocusPlayground.css';

const EASE = [0.22, 1, 0.36, 1];

/* =========================================================
   Locus design system pieces, shared by the case study:
   <Tokens /> colour swatches (click to copy) and
   <Playground /> live components with every state.
   Rebuilt from the Figma library.
   ========================================================= */

const TOKENS = [
  { name: 'Brand primary', hex: '#4338CA', job: 'Buttons, links' },
  { name: 'Brand subtle', hex: '#DDD6FE', job: 'Decision tags' },
  { name: 'Accent lime', hex: '#E0FF82', job: 'Confirmed, action items' },
  { name: 'Text primary', hex: '#18181B', job: 'Main text' },
  { name: 'Text secondary', hex: '#4E5969', job: 'Supporting text' },
  { name: 'Success', hex: '#166534', job: 'Connected, done' },
  { name: 'Warning', hex: '#B45309', job: 'Expiring soon' },
  { name: 'Danger', hex: '#991B1B', job: 'Blockers, errors' },
];

// Components in the playground, grouped the same way as the Figma file
const GROUPS = [
  { group: 'Actions', items: ['Button', 'Flag toggle'] },
  { group: 'Inputs', items: ['Text field', 'Switch', 'Radio'] },
  { group: 'Decisions', items: ['Decision row', 'Type pill', 'Status pill'] },
  { group: 'Status', items: ['Source card'] },
];

// Each component's properties. The first value is the default unless DEFAULTS says otherwise.
const PLAYGROUND = {
  Button: { Type: ['Primary', 'Secondary', 'Ghost', 'Link', 'Danger', 'Accent'], State: ['Default', 'Hover', 'Focus', 'Pressed', 'Disabled', 'Loading'] },
  'Flag toggle': { Selected: ['Off', 'On'], State: ['Default', 'Hover', 'Focus', 'Disabled'] },
  'Text field': { State: ['Default', 'Focus', 'Filled', 'Error', 'Disabled'] },
  Switch: { Checked: ['On', 'Off'], State: ['Default', 'Focus', 'Disabled'] },
  Radio: { Checked: ['On', 'Off'], State: ['Default', 'Focus', 'Disabled'] },
  'Decision row': { State: ['Default', 'Expanded', 'Flagging', 'Flagged'] },
  'Type pill': { Type: ['Decision', 'Action item', 'Blocker'] },
  'Status pill': { Status: ['Current', 'Confirmed', 'Superseded'] },
  'Source card': { State: ['Connected', 'Expiring', 'Disconnected', 'Add new'] },
};
const DEFAULTS = { 'Decision row': { State: 'Expanded' } };

const PLAYGROUND_NOTES = {
  Button: 'One Button replaced seven different ones. Pick a type and a state: every combination is designed, including focus for keyboard users and loading.',
  'Flag toggle': 'Lets people mark a decision the AI may have got wrong. The words change too, not just the color.',
  'Text field': 'Label, box and helper text in one piece. The error says what is wrong in words, not just in red.',
  Switch: 'For settings that apply right away, like pausing capture.',
  Radio: 'For picking one option from a short list, like how long to keep messages.',
  'Decision row': 'The core unit of Locus. AI made this claim, so the row shows who, where, and how confident, and lets people flag it.',
  'Type pill': 'One color per type, used everywhere: the feed, the log and the weekly Pulse.',
  'Status pill': 'Decisions change. Superseded keeps the old answer visible instead of deleting it.',
  'Source card': 'Connection health is always visible. Expiring warns people before capture stops, so missing data is never a surprise.',
};

/* ---------- Live components (rebuilt from the Figma library) ---------- */

const TypePill = ({ type }) => {
  const cls = { Decision: 'decision', 'Action item': 'action', Blocker: 'blocker' }[type];
  return <span className={`lc-pill ${cls}`}>{type}</span>;
};

const StatusPill = ({ status }) => (
  <span className={`lc-pill status-${status.toLowerCase()}`}>{status}</span>
);

const LcButton = ({ kind, children, onClick }) => {
  const cls = { Primary: 'primary', Secondary: 'secondary', 'No border': 'ghost', Delete: 'delete', Flag: 'primary', Flagged: 'primary' }[kind];
  return (
    <button className={`lc-btn ${cls}`} onClick={onClick}>
      {(kind === 'Flag' || kind === 'Flagged') && <span aria-hidden="true">⚑</span>}
      {kind === 'Delete' && <span aria-hidden="true">🗑</span>}
      {children || kind}
    </button>
  );
};

const SourceCard = ({ state }) => {
  if (state === 'Add new') return <div className="lc-source add">+ Add New Source</div>;
  const s = {
    Connected: ['ok', 'Active', 'Synced today 9:00 am'],
    Expiring: ['warn', 'Expiring', 'Access expires in 3 days'],
    Disconnected: ['bad', 'Disconnected', 'Stopped capturing Nov 12'],
  }[state];
  return (
    <div className="lc-source">
      <span className="lc-logo">#</span>
      <div>
        <strong>Slack</strong>
        <small>{s[2]}</small>
      </div>
      <span className={`lc-dot ${s[0]}`}>{s[1]}</span>
      {state !== 'Connected' && <button className="lc-btn primary lc-source-cta" type="button">Reconnect</button>}
    </div>
  );
};

/* New components from the cleanup: Button, Flag toggle, Text field, Switch, Radio */

const DsButton = ({ type, state }) => (
  <button type="button" className={`lc-btn ${type.toLowerCase()} is-${state.toLowerCase()}`} disabled={state === 'Disabled'} tabIndex={-1}>
    {state === 'Loading' && <span className="lc-spin" aria-hidden="true" />}
    {state === 'Loading' ? 'Saving' : 'Save changes'}
  </button>
);

const FlagToggle = ({ selected, state }) => (
  <button type="button" className={`lc-btn primary is-${state.toLowerCase()}`} disabled={state === 'Disabled'} tabIndex={-1} aria-pressed={selected === 'On'}>
    <span aria-hidden="true">{selected === 'On' ? '⚑' : '⚐'}</span>
    {selected === 'On' ? 'Flagged' : 'Flag'}
  </button>
);

const TextField = ({ state }) => {
  const filled = state === 'Filled' || state === 'Error';
  return (
    <div className={`lc-field is-${state.toLowerCase()}`}>
      <span className="lc-field-label">Note</span>
      <div className="lc-field-box">{filled ? 'Weekly sync with design' : <span className="ph">Optional note</span>}</div>
      <span className="lc-field-help">{state === 'Error' ? 'Keep it under 200 characters' : 'Only your team can see this'}</span>
    </div>
  );
};

const Switch = ({ checked, state }) => (
  <div className={`lc-choice is-${state.toLowerCase()}`}>
    <span className={`lc-switch ${checked === 'On' ? 'on' : ''}`}><span /></span>
    Pause capture
  </div>
);

const Radio = ({ checked, state }) => (
  <div className={`lc-choice is-${state.toLowerCase()}`}>
    <span className={`lc-radio ${checked === 'On' ? 'on' : ''}`}><span /></span>
    Keep messages for 30 days
  </div>
);

const DecisionRow = ({ state, setState }) => {
  const open = state !== 'Default';
  return (
    <div className={`lc-row ${open ? 'open' : ''}`}>
      <button className="lc-row-head" onClick={() => setState(open ? 'Default' : 'Expanded')} aria-expanded={open}>
        <TypePill type="Decision" />
        <span className="lc-sum">Adopt PostgreSQL for the context layer</span>
        <span className="lc-src">Slack #engineering</span>
        <StatusPill status="Current" />
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="lc-row-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: EASE }}
          >
            <dl>
              <dt>Participants</dt><dd>@jwest, @priya, @mtanaka</dd>
              <dt>Source</dt><dd>Notion · #product-planning · Mar 12, 9:41am</dd>
              <dt>Confidence</dt><dd>0.92 · confirmed decision</dd>
            </dl>
            <div className="lc-actions">
              <LcButton kind="Secondary">View Original</LcButton>
              {state === 'Flagged'
                ? <LcButton kind="Flagged" onClick={() => setState('Expanded')}>Flagged</LcButton>
                : <LcButton kind="Flag" onClick={() => setState('Flagging')}>Flag</LcButton>}
            </div>
            <AnimatePresence>
              {state === 'Flagging' && (
                <motion.div
                  className="lc-flag"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                >
                  <p>Why are you flagging this?</p>
                  <div className="lc-chips">
                    {['Inaccurate', 'Outdated', 'Other'].map((c) => <span key={c}>{c}</span>)}
                  </div>
                  <div className="lc-actions end">
                    <LcButton kind="Secondary" onClick={() => setState('Expanded')}>Cancel</LcButton>
                    <LcButton kind="Primary" onClick={() => setState('Flagged')}>Submit Flag</LcButton>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};


export function Tokens() {
  const [copied, setCopied] = useState(null);
  const copyHex = (hex) => {
    try { navigator.clipboard && navigator.clipboard.writeText(hex); } catch (e) { /* ignore */ }
    setCopied(hex);
    setTimeout(() => setCopied(null), 1400);
  };
  return (
    <div className="lp">
      <div className="tokens">
        {TOKENS.map((t) => (
          <button key={t.hex} className="token" onClick={() => copyHex(t.hex)} aria-label={`Copy ${t.name} ${t.hex}`}>
            <div className="sw" style={{ background: t.hex }} />
            <div className="meta">
              <strong>{t.name}</strong>
              <small>{copied === t.hex ? 'Copied ✓' : t.hex}</small>
              <em>{t.job}</em>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

export function Playground() {
  const defaultsFor = (c) => Object.fromEntries(
    Object.entries(PLAYGROUND[c]).map(([k, opts]) => [k, (DEFAULTS[c] && DEFAULTS[c][k]) || opts[0]])
  );
  const [comp, setComp] = useState('Decision row');
  const [vals, setVals] = useState(defaultsFor('Decision row'));
  const pickComp = (c) => { setComp(c); setVals(defaultsFor(c)); };
  const setProp = (k, v) => setVals((s) => ({ ...s, [k]: v }));

  const renderComponent = () => {
    switch (comp) {
      case 'Decision row': return <DecisionRow state={vals.State} setState={(v) => setProp('State', v)} />;
      case 'Type pill': return <TypePill type={vals.Type} />;
      case 'Status pill': return <StatusPill status={vals.Status} />;
      case 'Source card': return <SourceCard state={vals.State} />;
      case 'Flag toggle': return <FlagToggle selected={vals.Selected} state={vals.State} />;
      case 'Text field': return <TextField state={vals.State} />;
      case 'Switch': return <Switch checked={vals.Checked} state={vals.State} />;
      case 'Radio': return <Radio checked={vals.Checked} state={vals.State} />;
      default: return <DsButton type={vals.Type} state={vals.State} />;
    }
  };

  return (
    <div className="lp">
      <div className="playground">
        <div className="props">
          <div className="props-title">Components</div>
          <div className="comp-list">
            {GROUPS.map((g) => (
              <React.Fragment key={g.group}>
                <div className="comp-group">{g.group}</div>
                {g.items.map((c) => (
                  <button key={c} className={`comp-item ${comp === c ? 'active' : ''}`} onClick={() => pickComp(c)}>{c}</button>
                ))}
              </React.Fragment>
            ))}
          </div>
          <div className="props-title">Properties</div>
          {Object.entries(PLAYGROUND[comp]).map(([k, opts]) => (
            <div className="prop-row" key={k}>
              <label>{k}</label>
              <div className="seg">
                {opts.map((v) => (
                  <button key={v} className={vals[k] === v ? 'on' : ''} onClick={() => setProp(k, v)}>{v}</button>
                ))}
              </div>
            </div>
          ))}
        </div>
        <div className="canvas">
          <span className="canvas-tag">◆ {comp} / {Object.values(vals).join(', ')}</span>
          <AnimatePresence mode="wait">
            <motion.div
              key={comp}
              className="canvas-stage"
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.25 }}
            >
              {renderComponent()}
            </motion.div>
          </AnimatePresence>
          <p className="canvas-note">
            {PLAYGROUND_NOTES[comp]}
            {comp === 'Decision row' && ' Click the row or the Flag button to try it.'}
          </p>
        </div>
      </div>
    </div>
  );
}
