import { paperZooHowItWorks } from './posts/paper-zoo-how-it-works';
import { paperZooArt } from './posts/paper-zoo-papercut-art';
import { timunMasFromTheTale } from './posts/timun-mas-from-the-tale';

// Body items are paragraphs. A line starting with "## " becomes a heading.
export interface Post { slug: string; date: string; title: string; summary: string; image?: string; body: string[]; }

// Newest first. Add a new entry here to publish an article.
const allPosts: Post[] = [
  timunMasFromTheTale,
  paperZooArt,
  paperZooHowItWorks,
  {
    slug: 'timun-mas-in-development',
    date: '2026-12-03',
    title: 'Timun Mas dan Buto Ijo is in development',
    summary: 'Our next game is inspired by a well-loved Indonesian folktale.',
    body: [
      'We are working on a new game, Timun Mas dan Buto Ijo, inspired by the Indonesian folktale of a brave girl born from a golden cucumber and the green giant who comes to claim her.',
      'It is an endless runner for Android. You jump, slide and dash to stay ahead of Buto Ijo, collect rambutans to charge your dash, and spend coins on upgrades. A ten-page illustrated story tells the tale.',
      'It is still under development. We will share more here as the game takes shape.',
    ],
  },
  {
    slug: 'paper-zoo-internal-testing',
    date: '2026-11-23',
    title: 'Paper Zoo is now in internal testing',
    summary: 'Our paper-cut animal memory game has reached internal testing on Android.',
    body: [
      'Paper Zoo, our paper-cut storybook memory game for Android, has entered internal testing. That means the game is playable end to end and our testers are working through all 10 chapters and 100 levels.',
      'During this phase we are checking difficulty, performance on different devices and the overall feel of the game. Your feedback will shape the public release, so thank you to everyone helping out.',
      'We will share release news here as soon as we have it.',
    ],
  },
];

// Posts dated in the future stay hidden until the site is rebuilt on or after their date.
// A daily scheduled rebuild (see .github/workflows/deploy.yml) publishes them. The dev server shows everything.
const today = new Date().toISOString().slice(0, 10);
export const posts: Post[] = import.meta.env.DEV ? allPosts : allPosts.filter((p) => p.date <= today);
