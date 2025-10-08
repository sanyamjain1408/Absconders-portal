import { mockCriminals, mockDashboardStats, mockAnalytics } from './mockData';

// Dashboard functions
export const getDashboardStats = async () => {
  return mockDashboardStats;
};

export const getRecentActivities = async () => {
  return mockCriminals.slice(0, 5);
};

export const getDistrictOverview = async () => {
  return mockAnalytics.districtDistribution;
};

export const getCaseStatistics = async () => {
  return {
    monthly: mockAnalytics.monthlyCases,
    total: mockDashboardStats.totalCases
  };
};

export const getAnalytics = async (timeRange: 'daily' | 'weekly' | 'monthly' = 'daily') => {
  return mockAnalytics.timeSeries[timeRange];
};

export const getDistrictAnalytics = async () => {
  return Object.entries(mockAnalytics.districtDistribution).map(([district, cases]) => ({
    _id: district,
    totalCases: cases,
    activeWarrants: Math.floor(cases * 0.3) // 30% of cases have active warrants
  }));
};

// Case-related functions
export const getCriminalDetails = async (id: string) => {
  return mockCriminals.find(criminal => criminal.id === id) || null;
};

export const updateCaseStatus = async (id: string, status: string) => {
  const criminal = mockCriminals.find(c => c.id === id);
  if (criminal) {
    criminal.status = status;
    return { success: true, data: criminal };
  }
  return { success: false, error: 'Criminal not found' };
};

export const getCaseStatusHistory = async (id: string) => {
  return [
    { status: 'Wanted', date: '2024-03-01', updatedBy: 'Admin' },
    { status: 'Investigation', date: '2024-03-05', updatedBy: 'Admin' },
    { status: 'Arrested', date: '2024-03-10', updatedBy: 'Admin' }
  ];
};

export const getCaseAuditLogs = async (id: string) => {
  return [
    { action: 'Created', date: '2024-03-01', user: 'Admin' },
    { action: 'Updated', date: '2024-03-05', user: 'Admin' },
    { action: 'Status Changed', date: '2024-03-10', user: 'Admin' }
  ];
};

// Search and add functions
export const searchCriminals = async (query: string) => {
  return mockCriminals.filter(criminal => 
    criminal.name.toLowerCase().includes(query.toLowerCase()) ||
    criminal.district.toLowerCase().includes(query.toLowerCase())
  );
};

export const addCriminal = async (criminal: any) => {
  const newCriminal = {
    ...criminal,
    id: (mockCriminals.length + 1).toString(),
    imageUrl: "https://via.placeholder.com/150"
  };
  mockCriminals.push(newCriminal);
  return { success: true, data: newCriminal };
}; 