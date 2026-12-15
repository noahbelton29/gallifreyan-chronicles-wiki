import {themes as prismThemes} from 'prism-react-renderer';

const config = {
  title: 'Gallifreyan Chronicles Wiki',
  favicon: 'img/favicon.svg',
  tagline: 'Notes on making TARDISes with a mind of their own',
  url: 'https://noahbelton29.github.io',
  baseUrl: '/gallifreyan-chronicles-wiki/',
  organizationName: 'noahbelton29',
  projectName: 'gallifreyan-chronicles-wiki',
  deploymentBranch: 'gh-pages',
  trailingSlash: false,
  onBrokenLinks: 'throw',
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
          showLastUpdateTime: false,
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
      title: 'Gallifreyan Chronicles Wiki',
      items: [
        {type: 'docSidebar', sidebarId: 'wiki', position: 'left', label: 'Personalities'},
        {href: 'https://github.com/noahbelton29/gallifreyan-chronicles-wiki', label: 'GitHub', position: 'right'},
      ],
    },
    footer: {
      style: 'light',
      copyright: 'Fan-made, not affiliated with the BBC. Edit any page on GitHub if something here is wrong.',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.dracula,
      additionalLanguages: ['java', 'json'],
    },
    tableOfContents: {
      minHeadingLevel: 2,
      maxHeadingLevel: 3,
    },
  },
};

export default config;
