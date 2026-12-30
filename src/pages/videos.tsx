import type {ReactNode} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Heading from '@theme/Heading';

import styles from './videos.module.css';

// Self-hosted on Cloudflare R2 behind a custom domain. Change this one line
// if the bucket or hostname moves; file names below stay the same.
const VIDEO_BASE = 'https://videos.aerion.3df.io/';

type VideoItem = {
  title: string;
  blurb: string;
  file: string;
  poster: string;
  docs: string;
};

const VIDEOS: VideoItem[] = [
  {
    title: 'Command Launcher',
    blurb: 'One box to get anywhere and search everything.',
    file: '01-command-launcher.mp4',
    poster: '/img/videos/01-command-launcher.jpg',
    docs: '/docs/features/command-launcher',
  },
  {
    title: 'Inbox triage from the keyboard',
    blurb: 'j, k, v, d: clean your inbox without leaving the keyboard.',
    file: '02-inbox-triage.mp4',
    poster: '/img/videos/02-inbox-triage.jpg',
    docs: '/docs/features/keyboard-shortcuts',
  },
  {
    title: 'Focus mode',
    blurb: 'The thread, or one message, and nothing else.',
    file: '03-focus-mode.mp4',
    poster: '/img/videos/03-focus-mode.jpg',
    docs: '/docs/features/email-management#conversation-view',
  },
  {
    title: 'Make it yours',
    blurb: "Built-in themes, your own CSS, your desktop's colors.",
    file: '04-themes.mp4',
    poster: '/img/videos/04-themes.jpg',
    docs: '/docs/features/custom-themes',
  },
];

function VideoCard({title, blurb, file, poster, docs}: VideoItem) {
  return (
    <div className={styles.card}>
      <video
        className={styles.video}
        controls
        preload="none"
        playsInline
        poster={poster}
        src={VIDEO_BASE + file}
      />
      <div className={styles.cardBody}>
        <Heading as="h3" className={styles.cardTitle}>{title}</Heading>
        <p className={styles.cardBlurb}>{blurb}</p>
        <Link className={styles.cardLink} to={docs}>Read the docs →</Link>
      </div>
    </div>
  );
}

export default function Videos(): ReactNode {
  return (
    <Layout title="Visual Tour" description="Short tours of Aerion's features">
      <main className={styles.page}>
        <div className="container">
          <Heading as="h1" className={styles.title}>See Aerion in action</Heading>
          <p className={styles.subtitle}>Thirty-second tours. No sound needed.</p>
          <div className={styles.grid}>
            {VIDEOS.map((v) => (
              <VideoCard key={v.file} {...v} />
            ))}
          </div>
        </div>
      </main>
    </Layout>
  );
}
