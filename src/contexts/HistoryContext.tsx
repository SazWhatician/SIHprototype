import React, { createContext, useContext, useState } from 'react';

export interface HistoryRecord {
  id: string;
  crop: string;
  location: string;
  predicted_yield: number;
  confidence: number;
  harvest_date: string;
  created_at: string;
  weather: {
    temperature: string;
    humidity: string;
    rainfall: string;
    wind: string;
  };
  soil_parameters: {
    nitrogen: number;
    phosphorus: number;
    potassium: number;
    ph_level: number;
    organic_matter: number;
    moisture: number;
  };
  recommendations: Array<{
    type: string;
    title: string;
    description: string;
    priority: string;
    status: string;
  }>;
}

interface HistoryContextType {
  history: HistoryRecord[];
  addRecord: (record: Omit<HistoryRecord, 'id' | 'created_at'>) => void;
  getRecord: (id: string) => HistoryRecord | undefined;
}

const HistoryContext = createContext<HistoryContextType | undefined>(undefined);

export const useHistory = () => {
  const context = useContext(HistoryContext);
  if (!context) {
    throw new Error('useHistory must be used within a HistoryProvider');
  }
  return context;
};

// Mock data
const mockHistory: HistoryRecord[] = [
  {
    id: '1',
    crop: 'Rice',
    location: 'Bhubaneswar, Odisha',
    predicted_yield: 4.2,
    confidence: 94,
    harvest_date: '2024-11-15',
    created_at: '2024-09-28T10:30:00Z',
    weather: {
      temperature: '28°C',
      humidity: '75%',
      rainfall: '12mm',
      wind: '8 km/h'
    },
    soil_parameters: {
      nitrogen: 180,
      phosphorus: 45,
      potassium: 200,
      ph_level: 6.2,
      organic_matter: 2.8,
      moisture: 65
    },
    recommendations: [
      {
        type: 'fertilizer',
        title: 'Apply Phosphorus Fertilizer',
        description: 'Apply 25kg/ha of phosphorus fertilizer in next 7 days',
        priority: 'high',
        status: 'completed'
      }
    ]
  },
  {
    id: '2',
    crop: 'Wheat',
    location: 'Cuttack, Odisha',
    predicted_yield: 3.8,
    confidence: 89,
    harvest_date: '2024-12-10',
    created_at: '2024-09-25T14:20:00Z',
    weather: {
      temperature: '26°C',
      humidity: '68%',
      rainfall: '8mm',
      wind: '6 km/h'
    },
    soil_parameters: {
      nitrogen: 150,
      phosphorus: 38,
      potassium: 180,
      ph_level: 6.8,
      organic_matter: 3.2,
      moisture: 58
    },
    recommendations: [
      {
        type: 'irrigation',
        title: 'Increase Water Supply',
        description: 'Increase irrigation frequency due to low moisture',
        priority: 'medium',
        status: 'pending'
      }
    ]
  }
];

export const HistoryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [history, setHistory] = useState<HistoryRecord[]>(mockHistory);

  const addRecord = (record: Omit<HistoryRecord, 'id' | 'created_at'>) => {
    const newRecord: HistoryRecord = {
      ...record,
      id: Date.now().toString(),
      created_at: new Date().toISOString(),
    };
    setHistory(prev => [newRecord, ...prev]);
  };

  const getRecord = (id: string) => {
    return history.find(record => record.id === id);
  };

  return (
    <HistoryContext.Provider value={{ history, addRecord, getRecord }}>
      {children}
    </HistoryContext.Provider>
  );
};