import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  docsSidebar: [
    {
      type: 'doc',
      id: 'index',
      label: 'Welcome',
    },
    {
      type: 'doc',
      id: 'getting-started',
      label: 'Getting Started',
    },
    {
      type: 'doc',
      id: 'glossary',
      label: 'Glossary',
    },
    {
      type: 'doc',
      id: 'whats-new',
      label: "What's new",
    },
    {
      type: 'category',
      label: 'Features',
      collapsed: false,
      items: [
        'features/signing-in',
        'features/sharing-with-people',
        'features/nodes-connections',
        'features/navigation',
        'features/info-panel',
        'features/library',
        'features/move-to-graph',
        'features/views',
        'features/types-tags',
        'features/history',
        'features/pins',
        'features/notes',
        'features/links',
        'features/tunnels',
        'features/media',
        'features/themes-layouts',
        'features/embedding-sharing',
      ],
    },
    {
      type: 'category',
      label: 'Integrations',
      collapsed: false,
      link: {
        type: 'doc',
        id: 'integrations/index',
      },
      items: [
        {
          type: 'category',
          label: 'MCP Server',
          link: {
            type: 'doc',
            id: 'integrations/mcp/index',
          },
          items: [
            'integrations/mcp/connect-an-agent',
            'integrations/mcp/setup',
            'integrations/mcp/resources',
            'integrations/mcp/troubleshooting',
          ],
        },
        {
          type: 'doc',
          id: 'integrations/google-drive/index',
          label: 'Google Drive',
        },
        {
          type: 'doc',
          id: 'integrations/notion/index',
          label: 'Notion',
        },
      ],
    },
    {
      type: 'doc',
      id: 'users/index',
      label: 'Users Guide',
    },
    {
      type: 'doc',
      id: 'developers/index',
      label: 'Developers Guide',
    },
    {
      type: 'doc',
      id: 'agents/index',
      label: 'Agents Guide',
    },
    {
      type: 'doc',
      id: 'deployment-guide',
      label: 'Deployment Guide',
    },
  ],
};

export default sidebars;
