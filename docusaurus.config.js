import {themes as prismThemes} from 'prism-react-renderer';

const config = {
  title: 'Gallifreyan Chronicles Wiki',
  favicon: 'img/favicon.svg',
  tagline: 'Give your TARDIS a mind of its own',
  url: 'https://noahbelton29.github.io',
  baseUrl: '/gallifreyan-chronicles-wiki/',
  organizationName: 'noahbelton29',
  projectName: 'gallifreyan-chronicles-wiki',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',
  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
    },
  },
  i18n: {
    defaultLocale: 'en-GB',
    locales: ['en-GB'],
  },
  headTags: [
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.googleapis.com'}},
    {tagName: 'link', attributes: {rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: 'anonymous'}},
  ],
  stylesheets: [
    'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,400..700;1,9..144,400..600&family=Inter:wght@400..700&family=JetBrains+Mono:wght@400;600&display=swap',
  ],
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: 'docs',
          sidebarPath: './sidebars.js',
          editUrl: 'https://github.com/noahbelton29/gallifreyan-chronicles-wiki/edit/main/',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      },
    ],
  ],
  themeConfig: {
    colorMode: {
      defaultMode: 'light',
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Gallifreyan Chronicles',
      logo: {alt: '', src: 'img/favicon.svg'},
      items: [
        {type: 'doc', docId: 'first-personality', label: 'Get started', position: 'left'},
        {type: 'doc', docId: 'mind/overview', label: 'The mind', position: 'left'},
        {type: 'doc', docId: 'events/index', label: 'Events', position: 'left'},
        {type: 'doc', docId: 'reactions/actions', label: 'Actions', position: 'left'},
        {href: 'https://github.com/noahbelton29/gallifreyan-chronicles-wiki', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      links: [
        {
          title: 'Learn',
          items: [
            {label: 'Your first personality', to: '/docs/first-personality'},
            {label: 'How a TARDIS thinks', to: '/docs/mind/overview'},
            {label: 'Examples', to: '/docs/examples'},
          ],
        },
        {
          title: 'Reference',
          items: [
            {label: 'Events', to: '/docs/events'},
            {label: 'Actions', to: '/docs/reactions/actions'},
            {label: 'Conditions', to: '/docs/reactions/conditions'},
          ],
        },
        {
          title: 'Help',
          items: [
            {label: 'When it won\'t load', to: '/docs/troubleshooting'},
            {label: 'Edit this wiki', href: 'https://github.com/noahbelton29/gallifreyan-chronicles-wiki'},
          ],
        },
      ],
      copyright: 'A fan-made Minecraft mod. Not affiliated with the BBC.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['java', 'json'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  },
};

export default config;
