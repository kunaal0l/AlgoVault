// Storage utility for AlgoVault
import { calculateStats } from './stats';

const STORAGE_KEYS = {
  PROBLEMS: 'algovault_problems',
  TEMPLATES: 'algovault_templates',
  SETTINGS: 'algovault_settings',
  STATS: 'algovault_stats'
};

// Problem storage
export const saveProblems = (problems) => {
  try {
    localStorage.setItem(STORAGE_KEYS.PROBLEMS, JSON.stringify(problems));
    
    // Update stats when problems are saved
    const stats = calculateStats(problems);
    saveStats(stats);
    
    return true;
  } catch (error) {
    console.error('Error saving problems:', error);
    return false;
  }
};

export const loadProblems = () => {
  try {
    const problems = localStorage.getItem(STORAGE_KEYS.PROBLEMS);
    return problems ? JSON.parse(problems) : [];
  } catch (error) {
    console.error('Error loading problems:', error);
    return [];
  }
};

// Template storage
export const saveTemplates = (templates) => {
  try {
    localStorage.setItem(STORAGE_KEYS.TEMPLATES, JSON.stringify(templates));
    return true;
  } catch (error) {
    console.error('Error saving templates:', error);
    return false;
  }
};

export const loadTemplates = () => {
  try {
    const templates = localStorage.getItem(STORAGE_KEYS.TEMPLATES);
    return templates ? JSON.parse(templates) : getDefaultTemplates();
  } catch (error) {
    console.error('Error loading templates:', error);
    return getDefaultTemplates();
  }
};

// Settings storage
export const saveSettings = (settings) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    return true;
  } catch (error) {
    console.error('Error saving settings:', error);
    return false;
  }
};

export const loadSettings = () => {
  try {
    const settings = localStorage.getItem(STORAGE_KEYS.SETTINGS);
    return settings ? JSON.parse(settings) : getDefaultSettings();
  } catch (error) {
    console.error('Error loading settings:', error);
    return getDefaultSettings();
  }
};

// Stats storage
export const saveStats = (stats) => {
  try {
    localStorage.setItem(STORAGE_KEYS.STATS, JSON.stringify(stats));
    return true;
  } catch (error) {
    console.error('Error saving stats:', error);
    return false;
  }
};

export const loadStats = () => {
  try {
    const stats = localStorage.getItem(STORAGE_KEYS.STATS);
    return stats ? JSON.parse(stats) : getDefaultStats();
  } catch (error) {
    console.error('Error loading stats:', error);
    return getDefaultStats();
  }
};

// Default data
const getDefaultTemplates = () => [
  {
    id: '1',
    name: 'Binary Search Template',
    category: 'Search',
    code: `// Binary Search Template
int binarySearch(vector<int>& nums, int target) {
    int left = 0, right = nums.size() - 1;
    
    while (left <= right) {
        int mid = left + (right - left) / 2;
        
        if (nums[mid] == target) return mid;
        else if (nums[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    
    return -1;
}`,
    description: 'Standard binary search implementation'
  },
  {
    id: '2',
    name: 'DSU (Disjoint Set Union)',
    category: 'Data Structures',
    code: `// DSU Implementation
class DSU {
private:
    vector<int> parent, rank;
    
public:
    DSU(int n) {
        parent.resize(n);
        rank.resize(n, 0);
        for (int i = 0; i < n; i++) {
            parent[i] = i;
        }
    }
    
    int find(int x) {
        if (parent[x] != x) {
            parent[x] = find(parent[x]);
        }
        return parent[x];
    }
    
    void unite(int x, int y) {
        int px = find(x), py = find(y);
        if (px == py) return;
        
        if (rank[px] < rank[py]) {
            parent[px] = py;
        } else if (rank[px] > rank[py]) {
            parent[py] = px;
        } else {
            parent[py] = px;
            rank[px]++;
        }
    }
};`,
    description: 'Disjoint Set Union with path compression and union by rank'
  },
  {
    id: '3',
    name: 'Dijkstra\'s Algorithm',
    category: 'Graph',
    code: `// Dijkstra's Algorithm
vector<int> dijkstra(vector<vector<pair<int, int>>>& graph, int start) {
    int n = graph.size();
    vector<int> dist(n, INT_MAX);
    dist[start] = 0;
    
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> pq;
    pq.push({0, start});
    
    while (!pq.empty()) {
        int d = pq.top().first;
        int u = pq.top().second;
        pq.pop();
        
        if (d > dist[u]) continue;
        
        for (auto& [v, weight] : graph[u]) {
            if (dist[u] + weight < dist[v]) {
                dist[v] = dist[u] + weight;
                pq.push({dist[v], v});
            }
        }
    }
    
    return dist;
}`,
    description: 'Dijkstra\'s shortest path algorithm using priority queue'
  }
];

const getDefaultSettings = () => ({
  theme: 'light',
  codeTheme: 'monokai',
  fontSize: 14,
  autoSave: true,
  showLineNumbers: true
});

const getDefaultStats = () => ({
  totalProblems: 0,
  solvedProblems: 0,
  unsolvedProblems: 0,
  toReviewProblems: 0,
  problemsByDifficulty: {
    easy: 0,
    medium: 0,
    hard: 0
  },
  problemsByPlatform: {},
  problemsByTag: {},
  lastUpdated: new Date().toISOString()
});

// Export storage keys for other modules
export { STORAGE_KEYS }; 