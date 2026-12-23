import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  tutorialSidebar: [
    'overview',
    {type: 'category', label: 'Video course', link: {type: 'doc', id: 'videos/index'}, items: [
      'videos/install-and-set-up',
      'videos/build-your-first-course',
      'videos/enrol-learners',
      'videos/quizzes-and-results',
      'videos/assignments-and-grading',
      'videos/certificates-emails-and-launch',
      'videos/question-banks-and-pro-questions',
      'videos/feedback-and-item-analysis',
      'videos/cohorts-and-scorm',
      'videos/certificate-designer-and-badges',
      'videos/train-an-organisation',
      'videos/automations-and-imports',
      {type: 'category', label: 'Quick answers', collapsed: false, items: [
        'videos/course-in-two-languages', 'videos/vidyalms-on-wordpress',
        'videos/learner-data-request', 'videos/keyboard-and-screen-reader',
      ]},
    ]},
    {type: 'category', label: 'Getting started', collapsed: false, items: [
      'getting-started/joomla', 'getting-started/wordpress',
      'getting-started/workspace',
      'getting-started/first-course', 'getting-started/launch-checklist',
    ]},
    {type: 'category', label: 'Configure your academy', items: [
      'configuration/settings', 'configuration/learner-experience',
      'configuration/branding', 'configuration/template-integration',
      'configuration/users-permissions', 'configuration/files-storage', 'configuration/languages',
      'configuration/multilingual-courses',
    ]},
    {type: 'category', label: 'Build and teach courses', items: [
      'courses/course-builder', 'courses/lessons', 'courses/access-progression',
      'courses/quizzes', 'courses/question-banks', 'courses/question-types',
      'courses/assignments', 'courses/grading', 'courses/course-runs',
    ]},
    {type: 'category', label: 'Learners and organizations', items: [
      'people/enrolments', 'people/organizations', 'people/organization-learning',
      'people/seats-invitations', 'people/identity',
    ]},
    {type: 'category', label: 'Sell course access', items: [
      'commerce/overview', 'commerce/easycommerce', 'commerce/woocommerce',
      'commerce/subscriptions-refunds',
    ]},
    {type: 'category', label: 'Messages and automations', items: [
      'communication/notifications', 'communication/email-templates', 'communication/automations',
    ]},
    {type: 'category', label: 'Certificates and reports', items: [
      'credentials/certificates', 'credentials/credits-badges', 'credentials/custom-renderers',
      'reports/reports', 'reports/learning-time',
    ]},
    {type: 'category', label: 'AI and connected tools', items: [
      'ai/ai-assistants', 'integrations/advanced-learning', 'integrations/scorm', 'integrations/community-mobile',
    ]},
    {type: 'category', label: 'Maintain your site', items: [
      'maintenance/import-export', 'maintenance/scheduled-tasks',
      'maintenance/privacy', 'maintenance/updates-backups',
    ]},
    'learner-guide',
    {type: 'category', label: 'Help and reference', items: [
      'help/free-pro', 'help/troubleshooting', 'help/feature-reference', 'help/glossary',
      'vidyalms-changelog',
    ]},
  ],
};

export default sidebars;
