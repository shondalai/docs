import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'overview',
    {type: 'category', label: 'Getting started', collapsed: false, items: [
      'getting-started/joomla', 'getting-started/wordpress', 'getting-started/workspace',
      'getting-started/license', 'getting-started/permissions', 'getting-started/scheduler',
    ]},
    {type: 'category', label: 'Mobile app and notifications', items: [
      'mobile/tour', 'mobile/pairing', 'mobile/access', 'mobile/reminders',
      'mobile/inbox', 'mobile/troubleshooting',
    ]},
    {type: 'category', label: 'Software updates', items: [
      'updates/sources', 'updates/manual', 'updates/automatic', 'updates/troubleshooting',
    ]},
    {type: 'category', label: 'Backups and recovery', items: [
      'backups/setup', 'backups/destinations', 'backups/jobs', 'backups/verify',
      'backups/portable', 'backups/restore', 'backups/migrate',
    ]},
    {type: 'category', label: 'SiteHeron Shield', items: [
      'security/findings', 'security/shield', 'security/intelligence',
      'security/files', 'security/login-protection',
    ]},
    {type: 'category', label: 'Sign-in protection', items: [
      'security/mfa', 'security/passkeys', 'security/recovery',
    ]},
    {type: 'category', label: 'Site administration', items: [
      'admin/inbox', 'admin/privacy', 'admin/maintenance', 'admin/troubleshooting',
    ]},
  ],
};

export default sidebars;
