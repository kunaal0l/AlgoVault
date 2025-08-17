// Constants for AlgoVault

export const PLATFORMS = [
  { value: 'leetcode', label: 'LeetCode', color: 'bg-orange-100 text-orange-800' },
  { value: 'codeforces', label: 'Codeforces', color: 'bg-blue-100 text-blue-800' },
  { value: 'hackerrank', label: 'HackerRank', color: 'bg-green-100 text-green-800' },
  { value: 'atcoder', label: 'AtCoder', color: 'bg-purple-100 text-purple-800' },
  { value: 'codechef', label: 'CodeChef', color: 'bg-red-100 text-red-800' },
  { value: 'spoj', label: 'SPOJ', color: 'bg-yellow-100 text-yellow-800' },
  { value: 'other', label: 'Other', color: 'bg-gray-100 text-gray-800' }
];

export const DIFFICULTIES = [
  { value: 'easy', label: 'Easy', color: 'badge-easy' },
  { value: 'medium', label: 'Medium', color: 'badge-medium' },
  { value: 'hard', label: 'Hard', color: 'badge-hard' }
];

export const STATUSES = [
  { value: 'solved', label: 'Solved', color: 'badge-solved' },
  { value: 'unsolved', label: 'Unsolved', color: 'badge-unsolved' },
  { value: 'review', label: 'To Review', color: 'badge-review' }
];

export const COMMON_TAGS = [
  'Array', 'String', 'Hash Table', 'Dynamic Programming', 'Math',
  'Sorting', 'Greedy', 'Depth-First Search', 'Database', 'Binary Search',
  'Breadth-First Search', 'Tree', 'Matrix', 'Two Pointers', 'Bit Manipulation',
  'Stack', 'Heap (Priority Queue)', 'Graph', 'Design', 'Prefix Sum',
  'Backtracking', 'Sliding Window', 'Union Find', 'Linked List', 'Recursion',
  'Binary Tree', 'Trie', 'Binary Search Tree', 'Queue', 'Monotonic Stack',
  'Geometry', 'Interactive', 'Brainteaser', 'Memoization', 'Game Theory',
  'Randomized', 'Shortest Path', 'Combinatorics', 'Data Stream', 'Iterator',
  'Concurrency', 'Doubly-Linked List', 'Enumeration', 'Ordered Map',
  'Line Sweep', 'Rolling Hash', 'Suffix Array', 'Minimum Spanning Tree',
  'Strongly Connected Component', 'Eulerian Circuit', 'Radix Sort',
  'Counting Sort', 'Bucket Sort', 'Shell', 'Merge Sort', 'Quickselect',
  'Monotonic Queue', 'Number Theory', 'Simulation', 'Reservoir Sampling',
  'Rejection Sampling', 'Floyd\'s Cycle Detection', 'Pascal\'s Triangle',
  'Catalan Numbers', 'Inclusion-Exclusion', 'Chinese Remainder Theorem',
  'Euler\'s Totient Function', 'Sieve of Eratosthenes', 'Modular Arithmetic',
  'Fast Power', 'Matrix Exponentiation', 'Gaussian Elimination',
  'Linear Programming', 'Simplex Algorithm', 'Network Flow',
  'Maximum Flow', 'Minimum Cost Flow', 'Bipartite Matching',
  'Stable Marriage', 'Hall\'s Marriage Theorem', 'Dilworth\'s Theorem',
  'König\'s Theorem', 'Menger\'s Theorem', 'Kuratowski\'s Theorem',
  'Planar Graph', 'Euler Tour', 'Heavy-Light Decomposition',
  'Centroid Decomposition', 'Link-Cut Tree', 'Splay Tree',
  'Treap', 'AVL Tree', 'Red-Black Tree', 'B-Tree', 'Segment Tree',
  'Fenwick Tree', 'Sparse Table', 'Disjoint Sparse Table',
  'Wavelet Tree', 'Persistent Segment Tree', '2D Segment Tree',
  'Lazy Propagation', 'Heavy-Light Decomposition', 'Centroid Decomposition',
  'Link-Cut Tree', 'Splay Tree', 'Treap', 'AVL Tree', 'Red-Black Tree',
  'B-Tree', 'Segment Tree', 'Fenwick Tree', 'Sparse Table',
  'Disjoint Sparse Table', 'Wavelet Tree', 'Persistent Segment Tree',
  '2D Segment Tree', 'Lazy Propagation'
];

export const TEMPLATE_CATEGORIES = [
  'Search', 'Data Structures', 'Graph', 'Dynamic Programming',
  'String', 'Math', 'Geometry', 'Game Theory', 'Other'
];

export const CODE_THEMES = [
  'monokai', 'github', 'tomorrow', 'kuroir', 'twilight', 'xcode',
  'textmate', 'solarized_dark', 'solarized_light', 'terminal'
];

export const FONT_SIZES = [12, 14, 16, 18, 20, 22, 24];

// Chart colors for different categories
export const CHART_COLORS = [
  '#3B82F6', '#EF4444', '#10B981', '#F59E0B', '#8B5CF6',
  '#EC4899', '#06B6D4', '#84CC16', '#F97316', '#6366F1'
];

// Navigation items
export const NAV_ITEMS = [
  { path: '/', label: 'Dashboard', icon: 'Home' },
  { path: '/problems', label: 'Problems', icon: 'List' },
  { path: '/add-problem', label: 'Add Problem', icon: 'Plus' },
  { path: '/templates', label: 'Templates', icon: 'Code' },
  { path: '/stats', label: 'Statistics', icon: 'BarChart3' },
  { path: '/settings', label: 'Settings', icon: 'Settings' }
]; 