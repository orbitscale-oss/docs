import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';

export default defineConfig({
  site: 'https://docs.orbitscale.net',
  integrations: [
    starlight({
      title: 'Orbitscale',
      description:
        'Documentation for Orbitscale — a self-hosted security framework for blue teams to run offensive agents before attackers do.',
      logo: {
        light: './src/assets/logo-light.svg',
        dark: './src/assets/logo-dark.svg',
        alt: 'Orbitscale',
      },
      favicon: '/favicon.svg',
      customCss: ['./src/styles/custom.css'],
      social: [
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/orbitscale-oss/orbitscale',
        },
      ],
      editLink: {
        baseUrl: 'https://github.com/orbitscale-oss/docs/edit/main/',
      },
      sidebar: [
        {
          label: 'Getting Started',
          items: [
            { label: 'Overview', slug: 'getting-started/overview' },
            { label: 'Quickstart', slug: 'getting-started/quickstart' },
            { label: 'Your First Scan', slug: 'getting-started/first-scan' },
          ],
        },
        {
          label: 'Self-Hosting',
          items: [
            { label: 'Docker Compose', slug: 'self-hosting/docker-compose' },
            { label: 'Build from Source', slug: 'self-hosting/from-source' },
            { label: 'Configuration Reference', slug: 'self-hosting/configuration' },
            { label: 'TLS, Hardening & Backups', slug: 'self-hosting/tls-and-hardening' },
          ],
        },
        {
          label: 'Core Platform',
          items: [
            { label: 'Scopes & Authorization', slug: 'platform/scopes-and-authorization' },
            { label: 'Orchestrator & Chains', slug: 'platform/orchestrator' },
            { label: 'Orbitscale Verify', slug: 'platform/verification' },
            { label: 'Search & Query Language', slug: 'platform/search-and-query' },
            { label: 'Intel Feed & CVEs', slug: 'platform/intel-and-cves' },
            { label: 'Detection Hygiene & Egress', slug: 'platform/evasion-and-egress' },
          ],
        },
        {
          label: 'Frameworks',
          items: [
            { label: 'Integration Overview', slug: 'frameworks' },
            { label: 'Web Pentesting', slug: 'frameworks/web-pentesting' },
            { label: 'Code Scanning', slug: 'frameworks/code-scanning' },
          ],
        },
        {
          label: 'Reference',
          items: [
            { label: 'CLI Reference', slug: 'reference/cli' },
            { label: 'HTTP API', slug: 'reference/api' },
            { label: 'MCP Server', slug: 'reference/mcp' },
          ],
        },
      ],
    }),
  ],
});
