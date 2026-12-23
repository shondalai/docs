export type Chapter = {start: number; title: string};

export type Video = {
  id: string;
  youtube: string;
  slug: string;
  episode?: number;
  part?: 1 | 2;
  title: string;
  name: string;
  summary: string;
  seconds: number;
  recap?: number;
  published: string;
  chapters: Chapter[];
};

export const coursePlaylist = 'https://www.youtube.com/playlist?list=PLTClMwzeUXF8';

// Only videos that are public on YouTube belong here. Guides refer to them with <WatchVideo items="E04/1" />;
// an id that is not in this list shows nothing.
export const videos: Video[] = [
  {
    id: 'E01', youtube: '2gyZNhY5kKI', slug: 'install-and-set-up', episode: 1, part: 1,
    title: 'VidyaLMS 1: Install and set up your academy',
    name: 'Install and set up your academy',
    summary: 'Install VidyaLMS on Joomla 6 or WordPress, give learners a way in, match it to your site and keep the background work running.',
    seconds: 773, recap: 715, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 25, title: 'How do I install VidyaLMS on Joomla 6?'},
      {start: 173, title: 'How do I install VidyaLMS on WordPress?'},
      {start: 282, title: 'How do I give learners a way into the academy?'},
      {start: 427, title: 'How do I make it look like my site?'},
      {start: 592, title: 'How do I keep background work running?'},
    ],
  },
  {
    id: 'E02', youtube: 'QdwkrP9fTNs', slug: 'build-your-first-course', episode: 2, part: 1,
    title: 'VidyaLMS 2: Build your first course from scratch',
    name: 'Build your first course from scratch',
    summary: 'Build a complete course from an empty form: modules, reading and video lessons, a free preview, and the check before you publish.',
    seconds: 804, recap: 749, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I let an instructor teach and grade?'},
      {start: 160, title: 'How do I create a course and describe it?'},
      {start: 322, title: 'How do I build modules with reading and resource lessons?'},
      {start: 484, title: 'How do I add a video lesson and a free preview?'},
      {start: 604, title: 'How do I check, preview and publish a course?'},
    ],
  },
  {
    id: 'E03', youtube: 'Z1JDhDL_vCc', slug: 'enrol-learners', episode: 3, part: 1,
    title: 'VidyaLMS 3: Enrol learners and pace your course',
    name: 'Enrol learners and pace your course',
    summary: 'See how learners join a course, enrol them yourself, and set the order and pace in which lessons open.',
    seconds: 647, recap: 595, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How does a learner find and join a course?'},
      {start: 164, title: 'How do I enrol learners myself and restore lost access?'},
      {start: 308, title: 'What does a learner see in the player?'},
      {start: 434, title: 'How do I pace a course and lock modules until learners are ready?'},
    ],
  },
  {
    id: 'E04', youtube: '-LSvTLrbKQ8', slug: 'quizzes-and-results', episode: 4, part: 1,
    title: 'VidyaLMS 4: Quizzes, timers, results and regrading',
    name: 'Quizzes, timers, results and regrading',
    summary: 'Write a quiz with the six Free question types, set the rules of an attempt, and fix a wrong answer key for everyone at once.',
    seconds: 800, recap: 743, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I add a quiz and write the six Free question types?'},
      {start: 231, title: 'How do I set the rules of an attempt?'},
      {start: 342, title: 'What does a learner see when taking a quiz?'},
      {start: 492, title: 'What happens when a learner fails a quiz, loses the connection, or runs out of attempts?'},
      {start: 628, title: 'How do I fix a wrong answer key for everyone?'},
    ],
  },
  {
    id: 'E05', youtube: '_SKMx7cgTN8', slug: 'assignments-and-grading', episode: 5, part: 1,
    title: 'VidyaLMS 5: Assignments, rubrics and the grading queue',
    name: 'Assignments, rubrics and the grading queue',
    summary: 'Set a practical assignment with a rubric, grade a queue of work with the keyboard, and see who is falling behind.',
    seconds: 781, recap: 727, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I set a practical assignment with rubric criteria?'},
      {start: 176, title: 'How does a learner hand in work?'},
      {start: 294, title: 'How do I grade a queue fast with the keyboard?'},
      {start: 496, title: 'How do I review graded work and see who is behind?'},
      {start: 600, title: 'How do I see everything about one learner?'},
    ],
  },
  {
    id: 'E06', youtube: 'zi_25Z2dEps', slug: 'certificates-emails-and-launch', episode: 6, part: 1,
    title: 'VidyaLMS 6: Certificates, emails and your launch check',
    name: 'Certificates, emails and your launch check',
    summary: 'Decide what completes a course, issue certificates, set up your emails and check your academy before launch.',
    seconds: 841, recap: 775, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I define completion and issue a certificate?'},
      {start: 189, title: 'How do learners show a certificate, and how do you put one on hold?'},
      {start: 346, title: 'How do I choose which messages go out, and what can learners control?'},
      {start: 534, title: 'How do I make emails look like my academy?'},
      {start: 652, title: 'How do I check my academy before launch?'},
    ],
  },
  {
    id: 'E07', youtube: 'O7PjvlBu4EA', slug: 'question-banks-and-pro-questions', episode: 7, part: 2,
    title: 'VidyaLMS 7: Add Pro, question banks and 15 new types',
    name: 'Add Pro, question banks and 15 new types',
    summary: 'Add the Pro edition, keep your questions in reusable banks, try the Pro question types and give each learner a different, fair quiz.',
    seconds: 688, recap: 632, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I add Pro to my academy?'},
      {start: 144, title: 'How do I organise questions so I can use them again?'},
      {start: 261, title: 'Which Pro question type fits the skill I want to test?'},
      {start: 374, title: 'How do I author a Pro question in a bank?'},
      {start: 510, title: 'How do I give every learner a fair but different quiz?'},
    ],
  },
  {
    id: 'E08', youtube: 'LpGWkUdjdLU', slug: 'feedback-and-item-analysis', episode: 8, part: 2,
    title: 'VidyaLMS 8: Feedback, rubrics and item analysis',
    name: 'Feedback, rubrics and item analysis',
    summary: 'Give feedback while learners answer, grade open responses with a rubric, and find the questions that need work.',
    seconds: 574, recap: 519, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I give feedback while learners answer?'},
      {start: 170, title: 'How do I collect open responses and grade them with a rubric?'},
      {start: 303, title: 'How do I find questions that need work?'},
      {start: 423, title: 'How do I move questions in and out of VidyaLMS?'},
    ],
  },
  {
    id: 'E09', youtube: 'jcWHJIiMv4g', slug: 'cohorts-and-scorm', episode: 9, part: 2,
    title: 'VidyaLMS 9: Cohorts, timed release and SCORM 2004',
    name: 'Cohorts, timed release and SCORM 2004',
    summary: 'Run a course for a scheduled group, open content over time, remind learners who fall behind and add a SCORM 2004 package.',
    seconds: 527, recap: 469, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I run a course for a scheduled intake?'},
      {start: 167, title: 'How do I release content with Pro access conditions?'},
      {start: 272, title: 'How do I remind learners who fall behind?'},
      {start: 357, title: 'How do I deliver a SCORM 2004 package?'},
    ],
  },
  {
    id: 'E10', youtube: 'kNkPQV7XX0w', slug: 'certificate-designer-and-badges', episode: 10, part: 2,
    title: 'VidyaLMS 10: Design certificates and award badges',
    name: 'Design certificates and award badges',
    summary: 'Design your own certificate, attach it to a course, update people who already hold one, and award credits and badges.',
    seconds: 473, recap: 418, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I start a certificate design?'},
      {start: 112, title: 'How do I use the certificate designer?'},
      {start: 206, title: 'How do I attach a design to a course and update past holders?'},
      {start: 335, title: 'How do I award credits and badges?'},
    ],
  },
  {
    id: 'E11', youtube: 'Vz3dwgtXKXk', slug: 'train-an-organisation', episode: 11, part: 2,
    title: 'VidyaLMS 11: Organisations, units and seats',
    name: 'Organisations, units and seats',
    summary: 'Train a whole company: create an organisation with units, bring its people in, release a course and assign seats.',
    seconds: 520, recap: 462, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I set up an organisation?'},
      {start: 127, title: 'How do I add units and people?'},
      {start: 228, title: 'What does an organisation\'s learner see when they join?'},
      {start: 295, title: 'How do I release courses and fund seats?'},
      {start: 376, title: 'How do I govern an organisation\'s records?'},
    ],
  },
  {
    id: 'E12', youtube: '06WU2Hzlp6k', slug: 'automations-and-imports', episode: 12, part: 2,
    title: 'VidyaLMS 12: Automations, reports, imports, upkeep',
    name: 'Automations, reports, imports, upkeep',
    summary: 'Let the academy do the weekly work: automations, scheduled reports, course imports and a look at System health.',
    seconds: 513, recap: 445, published: '2026-12-23',
    chapters: [
      {start: 0, title: 'Introduction'},
      {start: 40, title: 'How do I build and rehearse an automation?'},
      {start: 147, title: 'How do I run, export and schedule reports?'},
      {start: 262, title: 'How do I bring a course in from another site?'},
      {start: 345, title: 'How do I keep a growing academy healthy?'},
    ],
  },
  {
    id: 'B1', youtube: '7y-_Q6AdyGU', slug: 'course-in-two-languages',
    title: 'VidyaLMS: offer a course in two languages on Joomla',
    name: 'Offer a course in two languages on Joomla',
    summary: 'Your site speaks two languages. This short video shows how to offer the same course in both on Joomla, and how to link the two versions.',
    seconds: 103, published: '2026-12-23',
    chapters: [],
  },
  {
    id: 'B2', youtube: 'C21I-EqslvY', slug: 'vidyalms-on-wordpress',
    title: 'VidyaLMS on WordPress: is it the same as on Joomla?',
    name: 'VidyaLMS on WordPress',
    summary: 'VidyaLMS runs on Joomla and on WordPress. This short video shows what is the same and what is different on WordPress.',
    seconds: 223, published: '2026-12-23',
    chapters: [],
  },
  {
    id: 'B3', youtube: '_YNpK_5NC_A', slug: 'learner-data-request',
    title: 'VidyaLMS: handle a learner\'s data request',
    name: 'Handle a learner\'s data request',
    summary: 'A learner asks for a copy of their data, or asks you to delete it. This short video shows how to handle both.',
    seconds: 115, published: '2026-12-23',
    chapters: [],
  },
  {
    id: 'B4', youtube: '4Dl6zAIDrw0', slug: 'keyboard-and-screen-reader',
    title: 'VidyaLMS by keyboard and with a screen reader',
    name: 'Use VidyaLMS by keyboard and with a screen reader',
    summary: 'Some learners never touch a mouse. This short video goes from the catalogue to a quiz with the keyboard only, and shows the text a screen reader is given.',
    seconds: 104, published: '2026-12-23',
    chapters: [],
  },
];
