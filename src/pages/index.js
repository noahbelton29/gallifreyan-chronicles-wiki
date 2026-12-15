import React from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import CodeBlock from '@theme/CodeBlock';
import styles from './index.module.css';

const SAMPLE = `{
  "how_common": 10,
  "refuses_to_fly_when": { "stress_above": 45 },
  "mallet": { "fear_needed_to_obey": 70 },
  "on": {
    "unwilling_to_fly": ["refuse", "reveal"],
    "mallet_hit": [
      { "type": "hit_back", "if": "not is_owner" }
    ],
    "landing": [
      { "type": "sparks", "size": "big", "chance": 0.25 }
    ]
  }
}`;

const EVENTS = [
  ['unwilling_to_fly', 'The lever goes, and it says no.', 'unwilling-to-fly'],
  ['mallet_seen', 'Someone it fears picks up the mallet.', 'mallet-seen'],
  ['mallet_hit', 'Every swing, and what it does about it.', 'mallet-hit'],
  ['mallet_hit_while_terrified', 'Frozen solid, being beaten out of it.', 'mallet-hit-while-terrified'],
  ['scared_by_player_entering', 'Someone it dreads walks through the door.', 'scared-by-player-entering'],
  ['stroked_too_much', 'Petted long past the point of patience.', 'stroked-too-much'],
  ['taking_off', 'Into the vortex.', 'taking-off'],
  ['landing', 'Back out again.', 'landing'],
];

const PILLARS = [
  {
    title: 'It has moods',
    body: 'Stress, trust, fear and trauma all move on their own clocks. Stress calms in minutes, trauma takes hours to fade.',
    to: '/docs/mind/overview',
  },
  {
    title: 'It reacts',
    body: 'Eight events, eighteen actions, and if, chance and pick_one to tie them together. All in plain JSON.',
    to: '/docs/events',
  },
  {
    title: 'It tells you when you are wrong',
    body: 'Typos, impossible combinations, numbers used like yes or no. Caught when the pack loads, with the fix in the message.',
    to: '/docs/troubleshooting',
  },
];

function Vortex() {
  return (
    <div className={styles.vortex} aria-hidden="true">
      <div className={styles.ring} />
      <div className={`${styles.ring} ${styles.ringTwo}`} />
      <div className={`${styles.ring} ${styles.ringThree}`} />
      <div className={styles.stars} />
    </div>
  );
}

export default function Home() {
  return (
    <Layout title="TARDIS personalities" description="How to make your own TARDIS personalities for Gallifreyan Chronicles">
      <header className={styles.hero}>
        <Vortex />
        <div className={styles.heroInner}>
          <p className={styles.kicker}>Gallifreyan Chronicles wiki</p>
          <h1 className={styles.title}>
            Give your TARDIS
            <br />
            <em>a mind of its own</em>
          </h1>
          <p className={styles.lede}>
            Some TARDISes sulk. Some lock the doors on you. The aggressive ones hit back. This wiki shows you how they think,
            and how to write your own with nothing but a data pack.
          </p>
          <div className={styles.actions}>
            <Link className={`${styles.button} ${styles.primary}`} to="/docs/first-personality">
              Make your first one
            </Link>
            <Link className={styles.button} to="/docs/mind/overview">
              How a TARDIS thinks
            </Link>
          </div>
        </div>
      </header>

      <main>
        <section className={styles.section}>
          <div className={styles.split}>
            <div>
              <h2 className={styles.h2}>A whole personality fits on a postcard</h2>
              <p>
                This one won't fly once it's a bit stressed, gives in if you scare it enough, hits back at anyone who isn't
                its owner, and throws sparks on a quarter of its landings.
              </p>
              <p>
                Drop it in <code>data/&lt;yourpack&gt;/tardis_personality/</code>, run <code>/reload</code>, and new
                TARDISes have a chance of rolling it.
              </p>
              <Link to="/docs/files/personality-file">Every field, explained →</Link>
            </div>
            <div className={styles.code}>
              <CodeBlock language="json" title="grumpy.json">
                {SAMPLE}
              </CodeBlock>
            </div>
          </div>
        </section>

        <section className={styles.section}>
          <div className={styles.pillars}>
            {PILLARS.map((pillar) => (
              <Link key={pillar.title} to={pillar.to} className={styles.pillar}>
                <h3>{pillar.title}</h3>
                <p>{pillar.body}</p>
              </Link>
            ))}
          </div>
        </section>

        <section className={`${styles.section} ${styles.eventsSection}`}>
          <h2 className={styles.h2}>Eight things it can react to</h2>
          <p className={styles.sub}>Each one has its own page: when it fires, what has already happened by then, and what the built-in personalities do.</p>
          <div className={styles.events}>
            {EVENTS.map(([name, line, slug]) => (
              <Link key={name} to={`/docs/events/${slug}`} className={styles.event}>
                <code>{name}</code>
                <span>{line}</span>
              </Link>
            ))}
          </div>
        </section>
      </main>
    </Layout>
  );
}
