import {themes as prismThemes} from 'prism-react-renderer';

const config = {
  title: 'Gallifreyan Chronicles addon docs',
  favicon: 'img/icon.png',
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
  presets: [
    [
      'classic',
      {
        docs: {
          routeBasePath: '/',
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
      logo: {alt: 'Gallifreyan Chronicles', src: 'img/logo.png'},
      items: [
        {type: 'doc', docId: 'intro', label: 'Addons', position: 'left'},
        {type: 'doc', docId: 'data-addons', label: 'Data addons', position: 'left'},
        {type: 'doc', docId: 'java/getting-started', label: 'Java addons', position: 'left'},
        {type: 'doc', docId: 'content/personalities', label: 'Personalities', position: 'left'},
        {href: 'https://github.com/noahbelton29/gallifreyan-chronicles-wiki', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      copyright: 'Gallifreyan Chronicles addon docs. Not affiliated with the BBC.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['java', 'json', 'groovy', 'toml'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  },
};

export default config;
