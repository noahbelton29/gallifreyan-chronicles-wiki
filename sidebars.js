const sidebars = {
  wiki: [
    'intro',
    'addon-json',
    'installing',
    'data-addons',
    {
      type: 'category',
      label: 'Java addons',
      items: ['java/getting-started', 'java/api', 'java/client', 'java/mind'],
    },
    {
      type: 'category',
      label: 'What you can add',
      items: [
        'content/personalities',
        'content/explorer-notes',
        'content/interiors',
        'content/console-and-door-variants',
        'content/fades',
        'content/skies',
        'content/daleks',
      ],
    },
    {
      type: 'category',
      label: 'TARDIS personalities',
      items: [
        'first-personality',
        {
          type: 'category',
          label: 'How a TARDIS thinks',
          items: ['mind/overview', 'mind/stress', 'mind/trust', 'mind/fear', 'mind/trauma', 'mind/refusing', 'mind/discovery'],
        },
        {
          type: 'category',
          label: 'Events',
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
        'reactions/actions',
        'reactions/logic',
        'reactions/conditions',
        'files/personality-file',
        'files/traits',
        'examples',
      ],
    },
    'troubleshooting',
  ],
};

export default sidebars;
