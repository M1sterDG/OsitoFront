import type { Section } from '../types';

export const mockSections: Section[] = [
  {
    id: 'section-001',
    name: 'Cocina Principal',
    backgroundImage: '',
    devicePositions: [
      { deviceId: 'dev-001', x: 25, y: 35 },
      { deviceId: 'dev-002', x: 60, y: 55 },
    ],
    userId: 'user-001',
    createdAt: '2024-02-01T10:00:00.000Z',
  },
  {
    id: 'section-002',
    name: 'Almacén Frío',
    backgroundImage: '',
    devicePositions: [
      { deviceId: 'dev-003', x: 40, y: 40 },
      { deviceId: 'dev-006', x: 70, y: 30 },
    ],
    userId: 'user-001',
    createdAt: '2024-02-10T14:00:00.000Z',
  },
];
