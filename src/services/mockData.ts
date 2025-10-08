export const mockCriminals = [
  {
    id: "1",
    name: "John Doe",
    age: 35,
    gender: "Male",
    district: "Central",
    status: "Wanted",
    lastSeen: "2024-03-15",
    description: "Tall, dark hair, scar on left cheek",
    crimes: ["Robbery", "Assault"],
    imageUrl: "https://via.placeholder.com/150"
  },
  {
    id: "2",
    name: "Jane Smith",
    age: 28,
    gender: "Female",
    district: "North",
    status: "Arrested",
    lastSeen: "2024-03-10",
    description: "Medium height, blonde hair",
    crimes: ["Fraud"],
    imageUrl: "https://via.placeholder.com/150"
  }
];

export const mockDashboardStats = {
  totalCases: 150,
  activeCases: 45,
  solvedCases: 105,
  wantedCriminals: 12
};

export const mockAnalytics = {
  monthlyCases: [10, 15, 20, 18, 25, 30, 22, 28, 35, 40, 45, 50],
  districtDistribution: {
    Central: 30,
    North: 25,
    South: 20,
    East: 15,
    West: 10
  },
  timeSeries: {
    daily: Array.from({ length: 30 }, (_, i) => ({
      _id: `2024-03-${String(i + 1).padStart(2, '0')}`,
      newCases: Math.floor(Math.random() * 10) + 5,
      activeWarrants: Math.floor(Math.random() * 5) + 2
    })),
    weekly: Array.from({ length: 12 }, (_, i) => ({
      _id: `Week ${i + 1}`,
      newCases: Math.floor(Math.random() * 50) + 20,
      activeWarrants: Math.floor(Math.random() * 20) + 10
    })),
    monthly: Array.from({ length: 12 }, (_, i) => ({
      _id: `2024-${String(i + 1).padStart(2, '0')}`,
      newCases: Math.floor(Math.random() * 100) + 50,
      activeWarrants: Math.floor(Math.random() * 40) + 20
    }))
  }
}; 