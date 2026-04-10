import { config } from './config.ts';

export type SectionName = (typeof config.sections)[keyof typeof config.sections];
export type ColumnName = (typeof config.columns)[keyof typeof config.columns];

export type TestCase = {
  name: string;
  appSection: SectionName;
  taskTitle: string;
  column: ColumnName;
  expectedTags: string[];
};

export const testCases: TestCase[] = [
  {
    name: 'Test Case 1: Verify authentication feature is in Web Application To Do',
    appSection: config.sections.webApplication,
    taskTitle: 'Implement user authentication',
    column: config.columns.todo,
    expectedTags: ['Feature', 'High Priority']
  },
  {
    name: 'Test Case 2: Verify navigation bug is in Web Application To Do',
    appSection: config.sections.webApplication,
    taskTitle: 'Fix navigation bug',
    column: config.columns.todo,
    expectedTags: ['Bug']
  },
  {
    name: 'Test Case 3: Verify design system updates is in Web Application In Progress',
    appSection: config.sections.webApplication,
    taskTitle: 'Design system updates',
    column: config.columns.inProgress,
    expectedTags: ['Design']
  },
  {
    name: 'Test Case 4: Verify push notification system is in Mobile Application To Do',
    appSection: config.sections.mobileApplication,
    taskTitle: 'Push notification system',
    column: config.columns.todo,
    expectedTags: ['Feature']
  },
  {
    name: 'Test Case 5: Verify offline mode is in Mobile Application In Progress',
    appSection: config.sections.mobileApplication,
    taskTitle: 'Offline mode',
    column: config.columns.inProgress,
    expectedTags: ['Feature', 'High Priority']
  },
  {
    name: 'Test Case 6: Verify app icon design is in Mobile Application Done',
    appSection: config.sections.mobileApplication,
    taskTitle: 'App icon design',
    column: config.columns.done,
    expectedTags: ['Design']
  }
];
