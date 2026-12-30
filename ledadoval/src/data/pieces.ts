export type Piece = {
  id: string
  label: string
  mark: string
  category: string
  fact: string
  shape: string
  kind?: 'stripe' | 'small'
}

export const pieces: Piece[] = [
  {
    id: 'bts',
    label: 'Reveal fragment 7',
    mark: '7',
    category: 'Music',
    fact: 'BTS on repeat.',
    shape: 'polygon(0 0,100% 9%,100% 100%,0 100%)',
  },
  {
    id: 'swiftie',
    label: 'Reveal fragment 13',
    mark: '13',
    category: 'Music',
    fact: 'Written and directed by Taylor Swift.',
    shape: 'polygon(0 9%,100% 0,92% 100%,0 100%)',
  },
  {
    id: '5sos',
    label: 'Reveal fragment 5',
    mark: '5',
    category: 'Music',
    fact: '5SOS has a permanent spot in my heart.',
    shape: 'polygon(0 0,100% 0,92% 100%,8% 100%)',
  },
  {
    id: 'f1',
    label: 'Reveal fragment 44',
    mark: '44',
    category: 'Formula 1',
    fact: 'Lewis Hamilton Football Club, proud member.',
    shape: 'polygon(12% 0,100% 0,100% 100%,0 88%)',
  },
  {
    id: 'flamengo',
    label: 'Reveal striped fragment',
    mark: '',
    kind: 'stripe',
    category: 'Football',
    fact: 'Flamengo: my heart is red and black.',
    shape: 'polygon(0 0,100% 0,100% 88%,0 100%)',
  },
  {
    id: 'books',
    label: 'Reveal wave fragment',
    mark: '≈',
    category: 'Books',
    fact: 'As George R.R. Martin once said, a reader lives a thousand lives in just one, and Im truly passionate about the whole experience that reading brings.',
    shape: 'polygon(0 0,92% 0,100% 100%,0 100%)',
  },
  {
    id: 'basketball',
    label: 'Reveal Buzz fragment',
    mark: 'BUZZ',
    kind: 'small',
    category: 'Basketball',
    fact: 'Charlotte Hornets, through everything.',
    shape: 'polygon(0 0,100% 0,90% 100%,0 92%)',
  },
]
