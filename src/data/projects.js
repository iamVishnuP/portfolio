/**
 * Project data — features and technology stacks are verified against each
 * repository's actual implementation. Do not add unconfirmed capabilities.
 *
 * Cover images live in /public/images and are referenced by absolute URL so the
 * same paths resolve for both the rendering and the Open Graph metadata.
 */
const examTutor = '/images/exam-tutor.png'
const lms = '/images/lms.png'
const expenseTracker = '/images/expense-tracker.png'
const calorieTracker = '/images/calorie-tracker.png'

export const projects = [
  {
    id: 'exam-tutor',
    name: 'Exam Tutor',
    category: 'AI Integration',
    image: examTutor,
    imageAlt:
      'Exam Tutor project cover — an AI-assisted assessment dashboard with tutor and student roles, assessments, submissions, and AI evaluation',
    description:
      'An AI-assisted assessment and evaluation backend system designed to manage tutors, students, assessments, submissions, answer evaluation, and results.',
    tech: [
      'Python',
      'Django',
      'Django REST Framework',
      'Google Gemini API',
      'SQLite',
      'Token Authentication',
    ],
    features: [
      'Role-based tutor & student accounts',
      'Assessment, question & submission management',
      'Manual answer evaluation by tutors',
      'AI-assisted evaluation using Google Gemini',
    ],
    repo: 'https://github.com/iamVishnuP/exam_tutor',
  },
  {
    id: 'lms',
    name: 'Learning Management System',
    category: 'Backend Development',
    image: lms,
    imageAlt:
      'Learning Management System project cover — a backend LMS dashboard for managing courses, enrolments, and learning content',
    description:
      'A backend Learning Management System designed to manage courses, learning content, student enrolments, and learning activities.',
    tech: ['Python', 'Django', 'Django REST Framework', 'SQLite'],
    features: [
      'Course, module & lesson management',
      'Student enrolment workflow',
      'Course reviews & ratings',
      'Task management within modules',
    ],
    repo: 'https://github.com/iamVishnuP/learning_management_platform',
  },
  {
    id: 'expense-tracker',
    name: 'Expense Tracker',
    category: 'Backend Development · AI',
    image: expenseTracker,
    imageAlt:
      'Expense Tracker project cover — a personal finance backend dashboard with income and expense summaries and AI-powered scanning',
    description:
      'A personal finance backend application designed to manage income, expenses, financial transactions, and spending summaries with AI-powered bill scanning.',
    tech: [
      'Python',
      'Django',
      'Django REST Framework',
      'Google Gemini API',
      'SQLite',
    ],
    features: [
      'Add & manage income and expenses',
      'Category-wise summaries & reports',
      'Payment method tracking (UPI / cash)',
      'AI bill scanning via Google Gemini',
    ],
    repo: 'https://github.com/iamVishnuP/expense_tracker',
  },
  {
    id: 'calorie-tracker',
    name: 'Calorie Tracker',
    category: 'Backend Development · AI',
    image: calorieTracker,
    imageAlt:
      'Calorie Tracker project cover — a nutrition backend dashboard tracking daily calorie intake and meal-type summaries with AI food scanning',
    description:
      'A backend application designed to manage food information, track daily calorie intake, and monitor nutritional intake through meal-based summaries.',
    tech: [
      'Python',
      'Django',
      'Django REST Framework',
      'Google Gemini API',
      'SQLite',
    ],
    features: [
      'Food & meal logging',
      'Calorie intake summaries',
      'Meal-type breakdown (breakfast to snacks)',
      'AI food-image scanning via Google Gemini',
    ],
    repo: 'https://github.com/iamVishnuP/calorie_tracker',
  },
]
