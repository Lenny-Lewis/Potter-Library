export const coverTemplates = [
  {
    id: 'cosmic-foil',
    name: 'Cosmic Foil',
    description: 'Metallic type with orbital line-work for speculative thrillers.',
    preview: '/templates/cosmic-foil.svg',
    accent: '#dbe2ff',
  },
  {
    id: 'noir-stripe',
    name: 'Noir Stripe',
    description: 'High-contrast bars and restrained typography for suspense shelves.',
    preview: '/templates/noir-stripe.svg',
    accent: '#ffd3df',
  },
  {
    id: 'crimson-type',
    name: 'Crimson Type',
    description: 'Poster-led layout with a bold serif lockup for marquee releases.',
    preview: '/templates/crimson-type.svg',
    accent: '#ffe2bf',
  },
]

export const coverByTemplate = {
  'cosmic-foil': '/book-covers/origin.svg',
  'noir-stripe': '/book-covers/the-mistress.svg',
  'crimson-type': '/book-covers/the-fury.svg',
}

export const initialBooks = [
  {
    id: 'origin',
    title: 'Origin',
    author: 'Dan Brown',
    category: 'Thriller / Suspense',
    templateId: 'cosmic-foil',
    cover: '/book-covers/origin.svg',
    rating: 4.5,
    availableCopies: 4,
    totalCopies: 6,
    featured: true,
    description:
      'A future-shaking discovery pulls Robert Langdon into a layered mystery-thriller filled with symbols, secrets, and dangerous questions.',
  },
  {
    id: 'the-fury',
    title: 'The Fury',
    author: 'Alex Michaelides',
    category: 'Thriller / Suspense',
    templateId: 'crimson-type',
    cover: '/book-covers/the-fury.svg',
    rating: 4.2,
    availableCopies: 2,
    totalCopies: 4,
    featured: false,
    description:
      'A volatile reunion on a private island turns into a layered, unreliable account of obsession and betrayal.',
  },
  {
    id: 'the-mistress',
    title: 'The Mistress',
    author: 'Alex Michaelides',
    category: 'Psychological Thriller',
    templateId: 'noir-stripe',
    cover: '/book-covers/the-mistress.svg',
    rating: 4.0,
    availableCopies: 1,
    totalCopies: 3,
    featured: false,
    description:
      'A polished public life fractures as secrets surface and every polished detail starts to feel staged.',
  },
  {
    id: 'geralds-game',
    title: "Gerald's Game",
    author: 'Stephen King',
    category: 'Horror / Suspense',
    templateId: 'crimson-type',
    cover: '/book-covers/geralds-game.svg',
    rating: 4.4,
    availableCopies: 0,
    totalCopies: 2,
    featured: false,
    description:
      'A domestic escape collapses into a survival nightmare where memory and fear become equally dangerous.',
  },
  {
    id: 'dont-turn-around',
    title: "Don't Turn Around",
    author: 'Dupree-Lynch',
    category: 'Thriller / Suspense',
    templateId: 'noir-stripe',
    cover: '/book-covers/dont-turn-around.svg',
    rating: 3.9,
    availableCopies: 3,
    totalCopies: 5,
    featured: false,
    description:
      'A tense cat-and-mouse chase through compromised institutions forces every character to question who is watching.',
  },
  {
    id: 'origin-collector',
    title: 'Origin Collector',
    author: 'Dan Brown',
    category: 'Special Edition',
    templateId: 'cosmic-foil',
    cover: '/book-covers/origin-collector.svg',
    rating: 4.8,
    availableCopies: 1,
    totalCopies: 1,
    featured: false,
    description:
      'A collector-focused release with expanded presentation details and a premium cover page treatment.',
  },
]
