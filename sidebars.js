const sidebars = {
  wiki: [
    'intro',
    'first-personality',
    {
      type: 'category',
      label: 'How a TARDIS thinks',
      collapsed: false,
      items: ['mind/overview', 'mind/stress', 'mind/trust', 'mind/fear', 'mind/trauma', 'mind/refusing', 'mind/discovery'],
    },
    {
      type: 'category',
      label: 'Events',
      collapsed: false,
      link: {type: 'doc', id: 'events/index'},
      items: [
        'events/unwilling-to-fly',
        'events/mallet-seen',
        'events/mallet-hit',
        'events/mallet-hit-while-terrified',
        'events/scared-by-player-entering',
        'events/stroked-too-much',
        'events/taking-off',
        'events/landing',
      ],
    },
    {
      type: 'category',
      label: 'Writing reactions',
      collapsed: false,
      items: ['reactions/actions', 'reactions/logic', 'reactions/conditions'],
    },
    {
      type: 'category',
      label: 'The files',
      collapsed: false,
      items: ['files/personality-file', 'files/traits'],
    },
    'examples',
    'troubleshooting',
    'addons',
  ],
};

export default sidebars;
