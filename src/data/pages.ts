import type { ExplorePage } from '@types'

export const EXPLORE_PAGES: ExplorePage[] = [
  {
    name: 'Commands',
    href: '/commands',
    desc: 'My personal command wiki',
    group: 'content',
  },
  {
    name: 'Notes',
    href: '/notes',
    desc: 'Short and context from my days',
    group: 'content',
  },
  {
    name: 'Now',
    href: '/now',
    desc: "What I'm focusing on right now.",
    group: 'live',
  },
  {
    name: 'Focus',
    href: '/focus',
    desc: 'Current focus, Ascii style.',
    group: 'live',
  },
  {
    name: 'Statistics',
    href: '/stats',
    desc: 'My digital garden stats and Github activity.',
    group: 'live',
  },
  {
    name: 'Work',
    href: '/work',
    desc: 'My experience and work history.',
    group: 'content',
  },
  {
    name: 'Colophon',
    href: '/colophon',
    desc: 'How this site is built.',
    group: 'content',
  },
  {
    name: 'Credits',
    href: '/credits',
    desc: 'The technologies that power this website.',
    group: 'content',
  },
  {
    name: 'Uses',
    href: '/uses',
    desc: 'The tools, software, and stack I use every day.',
    group: 'identity',
  },
  {
    name: 'Keys',
    href: '/keys',
    desc: 'My public keys for encryption and signing.',
    group: 'identity',
  },
  {
    name: 'About',
    href: '/about',
    desc: 'A simple overview.',
    group: 'identity',
  },
]

export const MAIN_PAGES: ExplorePage[] = [
  {
    name: 'Home',
    href: '/',
    desc: 'The beginning of everything.',
    group: 'content',
  },
  {
    name: 'Blog',
    href: '/blog',
    desc: 'A collection of my lessons learned.',
    group: 'content',
  },
  {
    name: 'Projects',
    href: '/projects',
    desc: 'A collection of my projects.',
    group: 'content',
  },
  {
    name: 'Connect',
    href: '/connect',
    desc: 'Get in touch with me for collaboration or chats.',
    group: 'identity',
  },
]
