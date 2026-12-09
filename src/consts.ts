import type { Metadata, Site, Social } from '@types'

export const SITE: Site = {
  NAME: 'NaN',
  EMAIL: 'adnan@nanoolabs.dev',
  URL: 'https://garden.bynan.dev',
  REPO: 'https://github.com/aadnanmt/garden.bynan.dev',
  CDN: 'https://cdn.nanoolabs.dev',
  NUM_POSTS_ON_HOMEPAGE: 1,
  NUM_PROJECTS_ON_HOMEPAGE: 1,
}

export const LICENSE = {
  NAME: 'CC BY 4.0',
  URL: 'https://creativecommons.org/licenses/by/4.0/',
}

/**
 * SEO defaults. OG_SIZE follows the og spec's recommended 1200x630: default
 * image ships as .webp on cdn and nothing reads its real dimensions at
 * build time, so these are declared, not measured
 */
export const SEO = {
  DEFAULT_OG_IMAGE: `${SITE.CDN}/assets/identity/whoami.webp`,
  OG_WIDTH: 1200,
  OG_HEIGHT: 630,
  LOCALE: 'en_US',
}

export const HOME: Metadata = {
  TITLE: 'NaN',
  DESCRIPTION: 'Minimalist Dev & Tech Nerd',
}

export const BLOG: Metadata = {
  TITLE: 'Blog',
  DESCRIPTION: 'A collection of my articles',
  INTRO: ['A collection of my articles, lessons learned, and journey.'],
}

export const WORK: Metadata = {
  TITLE: 'Work',
  DESCRIPTION: 'Where I have worked and what I have done.',
  INTRO: ['Where I have worked and what I have done, the roles and the lessons.'],
}

export const PROJECTS: Metadata = {
  TITLE: 'Projects',
  DESCRIPTION: 'A collection of my projects, with links to repositories and demos.',
  INTRO: ['A collection of my projects with repositories and demos.'],
}

export const NOTFOUND: Metadata = {
  TITLE: '404',
  DESCRIPTION: 'Page not found, u can back to home page',
  INTRO: ["the page you're looking for doesn't exist."],
}

export const EXPLORE: Metadata = {
  TITLE: 'Explore',
  DESCRIPTION: 'Explore all pages on this site.',
  INTRO: [
    'You can use the links below to navigate through the different sections of this site >.<',
  ],
}

export const CONTACT: Metadata = {
  TITLE: 'Connect',
  DESCRIPTION: 'Get in touch with me',
  INTRO: ['Best ways to reach me, depending on what you need.'],
}

export const STATS: Metadata = {
  TITLE: 'Statistics',
  DESCRIPTION:
    'Content count in this digital garden, GitHub activity, and preference language breakdown',
  INTRO: [
    'Content count in this digital garden, GitHub activity, and preference language breakdown',
  ],
}

export const CREDITS: Metadata = {
  TITLE: 'Credits',
  DESCRIPTION: 'The tools and technologies that power this website.',
  INTRO: [
    'This project is made possible by the incredible open-source community and the following technologies:',
  ],
}

export const COLOPHON: Metadata = {
  TITLE: 'Colophon',
  DESCRIPTION: 'How this site is built: the stack, hosting, and standards.',
  INTRO: [
    'Why this site looks the way it does: what powers it, where it lives, and decisions behind the design.',
  ],
}

export const KEYS: Metadata = {
  TITLE: 'Public Keys',
  DESCRIPTION: 'Public keys for encryption and signing.',
  INTRO: ['Public keys for encryption and signing.'],
}

export const COMMANDS: Metadata = {
  TITLE: 'Commands',
  DESCRIPTION: 'A collection of commands and hacks that I use.',
  INTRO: [
    "This is my personal command wiki. Just pure functionality and specific use cases that i've tested myself.",
  ],
}

export const FOCUS: Metadata = {
  TITLE: 'Focus',
  DESCRIPTION: 'Current focus, Ascii style.',
  INTRO: ["This page shows what I'm currently learning on and allocation focus."],
}

export const NOTES: Metadata = {
  TITLE: 'Notes',
  DESCRIPTION: 'Short and context from my days, unpolished!',
  INTRO: [
    'Short and context from my days. Not lessons, just my random note. Mostly in english, sometimes not.',
  ],
}

export const NOW: Metadata = {
  TITLE: 'Now',
  DESCRIPTION: "What I'm focusing on right now.",
}

export const USES: Metadata = {
  TITLE: 'Uses',
  DESCRIPTION: 'Software, tools, and ecosystems I use every day.',
  INTRO: ['Software, tools, and ecosystems I use every day.'],
}

export const ABOUT: Metadata = {
  TITLE: 'About',
  DESCRIPTION: 'My background, setup, and notes.',
  INTRO: ['A simple overview.'],
}

export const SOCIALS: Social[] = [
  // Active (primary)
  {
    NAME: 'github',
    HREF: '/gh',
    DESCRIPTION: 'Where I store my code and experiments.',
    status: 'active',
  },
  {
    NAME: 'codeberg',
    HREF: '/cb',
    DESCRIPTION: 'Backup for my code and projects.',
    status: 'active',
  },
  {
    NAME: 'telegram',
    HREF: '/tg',
    DESCRIPTION: 'Best for direct and quick chat.',
    status: 'active',
  },
  // Balanced (used but not primary)
  {
    NAME: 'discord',
    HREF: '/dc',
    DESCRIPTION: 'Direct chat too, mostly for tech talk and gaming.',
    status: 'balanced',
  },
  {
    NAME: 'spotify',
    HREF: '/sp',
    DESCRIPTION: 'My playlists and what I am listening to.',
    status: 'balanced',
  },
  {
    NAME: 'ko-fi',
    HREF: '/kf',
    DESCRIPTION: 'Support my work and my experiments.',
    status: 'balanced',
  },
  // Inactive
  {
    NAME: 'x-twitter',
    HREF: '/x',
    DESCRIPTION: 'Thoughts, updates, and tech rants.',
    status: 'inactive',
  },
  {
    NAME: 'instagram',
    HREF: '/ig',
    DESCRIPTION: 'Personal bits and content .',
    status: 'inactive',
  },
  {
    NAME: 'gitlab',
    HREF: '/gl',
    DESCRIPTION: 'Another forge, less active.',
    status: 'inactive',
  },
  {
    NAME: 'threads',
    HREF: '/th',
    DESCRIPTION: 'Short-content and updates.',
    status: 'inactive',
  },
]

export const PROJECT_STATUS: Record<string, string> = {
  seed: '🌱',
  growing: '🌿',
  evergreen: '🌳',
  dormant: '🪦',
}
