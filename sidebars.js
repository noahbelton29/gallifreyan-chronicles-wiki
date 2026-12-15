const sidebars = {
  wiki: [
    {
      type: 'category',
      label: 'Getting started',
      collapsible: false,
      items: ['intro', 'basics', 'first-personality', 'installing', 'troubleshooting'],
    },
    {
      type: 'category',
      label: 'Things you can add',
      collapsed: false,
      link: {type: 'doc', id: 'content/index'},
      items: [
        'content/explorer-notes',
        'content/fades',
        'content/personalities',
        'content/console-and-door-variants',
        'content/skies',
        'content/interiors',
        'content/daleks',
      ],
    },
    {
      type: 'category',
      label: 'Personalities in depth',
      collapsed: true,
      items: [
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
    {
      type: 'category',
      label: 'Advanced',
      collapsed: true,
      items: [
        'data-addons',
        'addon-json',
        {
          type: 'category',
          label: 'Java addons',
          items: ['java/getting-started', 'java/api', 'java/client', 'java/mind'],
        },
      ],
    },
  ],
};

export default sidebars;
