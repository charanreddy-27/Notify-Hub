// Mock Data for Student Notification Platform

export const mockScholarships = [
  {
    id: 's1',
    title: 'Gates Cambridge Scholarship 2025',
    description: 'Full-cost scholarship for outstanding applicants from outside the UK to pursue a postgraduate degree at Cambridge University.',
    deadline: '2025-10-15',
    source: 'Gates Cambridge Trust',
    category: 'scholarships',
    url: '#'
  },
  {
    id: 's2',
    title: 'Fulbright Foreign Student Program',
    description: 'Grants for graduate students, young professionals and artists to study and conduct research in the United States.',
    deadline: '2025-09-01',
    source: 'U.S. Department of State',
    category: 'scholarships',
    url: '#'
  },
  {
    id: 's3',
    title: 'DAAD Research Grants',
    description: 'Scholarships for doctoral candidates and young academics to conduct research at German universities.',
    deadline: '2025-11-30',
    source: 'German Academic Exchange Service',
    category: 'scholarships',
    url: '#'
  },
  {
    id: 's4',
    title: 'Rhodes Scholarship 2026',
    description: 'Prestigious scholarship for postgraduate study at the University of Oxford. Covers fees, stipend, and airfare.',
    deadline: '2025-10-01',
    source: 'Rhodes Trust',
    category: 'scholarships',
    url: '#'
  }
];

export const mockCFPs = [
  {
    id: 'c1',
    title: 'ICML 2025 - Machine Learning Conference',
    description: 'International Conference on Machine Learning invites submissions on all aspects of machine learning.',
    deadline: '2025-08-15',
    source: 'ICML Organization',
    category: 'cfp',
    url: '#'
  },
  {
    id: 'c2',
    title: 'ACM CHI 2026 Call for Papers',
    description: 'Premier international conference on Human-Computer Interaction. Submit your research papers now.',
    deadline: '2025-09-20',
    source: 'ACM SIGCHI',
    category: 'cfp',
    url: '#'
  },
  {
    id: 'c3',
    title: 'NeurIPS 2025 Workshop Proposals',
    description: 'Submit workshop proposals for the Neural Information Processing Systems conference.',
    deadline: '2025-07-30',
    source: 'NeurIPS Foundation',
    category: 'cfp',
    url: '#'
  },
  {
    id: 'c4',
    title: 'IEEE CVPR 2025 Papers',
    description: 'Computer Vision and Pattern Recognition conference seeking innovative research submissions.',
    deadline: '2025-11-15',
    source: 'IEEE',
    category: 'cfp',
    url: '#'
  }
];

export const mockInvestorOpportunities = [
  {
    id: 'i1',
    title: 'Y Combinator Summer 2025 Batch',
    description: 'Apply to the worlds most prestigious startup accelerator. $500k investment for 7% equity.',
    deadline: '2025-08-31',
    source: 'Y Combinator',
    category: 'investors',
    url: '#'
  },
  {
    id: 'i2',
    title: 'Techstars University Program',
    description: 'Accelerator program specifically for student-led startups. Mentorship and funding opportunities.',
    deadline: '2025-09-15',
    source: 'Techstars',
    category: 'investors',
    url: '#'
  },
  {
    id: 'i3',
    title: 'NSF I-Corps Program',
    description: 'National Science Foundation program to help researchers commercialize technology innovations.',
    deadline: '2025-10-30',
    source: 'National Science Foundation',
    category: 'investors',
    url: '#'
  },
  {
    id: 'i4',
    title: 'Sequoia Arc Fellowship',
    description: 'Early-stage funding and mentorship for ambitious founders building transformative companies.',
    deadline: '2025-12-01',
    source: 'Sequoia Capital',
    category: 'investors',
    url: '#'
  }
];

export const mockUsers = [
  {
    id: 'u1',
    name: 'Demo User',
    email: 'demo@example.com',
    password: 'password123',
    preferences: {
      scholarships: true,
      cfp: true,
      investors: false
    }
  }
];
