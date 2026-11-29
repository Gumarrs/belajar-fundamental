export const navGroups = [
  { title: '', items: [{ label: 'Dashboard', to: '/', icon: 'i-lucide-layout-dashboard' }] },
  {
    title: 'Learning',
    items: [
      { label: 'Roadmap', to: '/learn', icon: 'i-lucide-map' },
      { label: 'Fundamentals', to: '/learn/fundamentals', icon: 'i-lucide-blocks' },
      { label: 'Python', to: '/learn/python', icon: 'i-lucide-file-code' },
      { label: 'JavaScript', to: '/learn/javascript', icon: 'i-lucide-braces' },
      { label: 'SQL Mastery', to: '/learn/sql', icon: 'i-lucide-database' },
      { label: 'OOP', to: '/learn/oop', icon: 'i-lucide-boxes' },
      { label: 'Data Structures', to: '/learn/data-structures', icon: 'i-lucide-network' },
      { label: 'Algorithms', to: '/learn/algorithms', icon: 'i-lucide-workflow' },
      { label: 'Big O', to: '/learn/big-o', icon: 'i-lucide-chart-line' },
      { label: 'Problem Solving', to: '/learn/problem-solving', icon: 'i-lucide-puzzle' }
    ]
  },
  {
    title: 'Practice',
    items: [
      { label: 'Code Playground', to: '/practice/playground', icon: 'i-lucide-square-terminal' },
      { label: 'Coding Challenges', to: '/practice/challenges', icon: 'i-lucide-swords' },
      { label: 'DSA Visualizer', to: '/practice/visualizer', icon: 'i-lucide-chart-column' },
      { label: 'SQL Playground', to: '/practice/sql', icon: 'i-lucide-table' },
      { label: 'Mock Interview', to: '/practice/interview', icon: 'i-lucide-timer' }
    ]
  },
  {
    title: 'Personal',
    items: [
      { label: 'Progress', to: '/progress', icon: 'i-lucide-trending-up' },
      { label: 'Flashcards', to: '/flashcards', icon: 'i-lucide-layers' },
      { label: 'Mistake Notebook', to: '/mistakes', icon: 'i-lucide-notebook-pen' },
      { label: 'Coding History', to: '/history', icon: 'i-lucide-history' },
      { label: 'Settings', to: '/settings', icon: 'i-lucide-settings' }
    ]
  }
]
