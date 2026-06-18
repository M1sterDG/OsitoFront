import React, { createContext, useContext } from 'react';
import type { Device, Alert, DeviceThreshold, Section } from '../types';
import { mockDevices } from '../mocks/mockDevices';
import { mockAlerts } from '../mocks/mockAlerts';
import { mockMetrics, defaultThresholds } from '../mocks/mockMetrics';
import { mockSections } from '../mocks/mockSections';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { generateId, generateApiKey } from '../utils/formatters';

interface AppDataContextValue {
  devices: Device[];
  alerts: Alert[];
  thresholds: DeviceThreshold[];
  sections: Section[];
  addDevice: (name: string, serialNumber: string) => Device;
  markAlertRead: (id: string) => void;
  markAllAlertsRead: () => void;
  updateThreshold: (threshold: DeviceThreshold) => void;
  addSection: (name: string, backgroundImage: string) => Section;
  updateSection: (section: Section) => void;
  deleteSection: (id: string) => void;
  unreadAlertsCount: number;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: React.ReactNode }) {
  const [devices, setDevices] = useLocalStorage<Device[]>('op_devices', mockDevices);
  const [alerts, setAlerts] = useLocalStorage<Alert[]>('op_alerts', mockAlerts);
  const [thresholds, setThresholds] = useLocalStorage<DeviceThreshold[]>('op_thresholds', mockMetrics);
  const [sections, setSections] = useLocalStorage<Section[]>('op_sections', mockSections);

  const unreadAlertsCount = alerts.filter((a) => !a.isRead).length;

  function addDevice(name: string, serialNumber: string): Device {
    const newDevice: Device = {
      id: generateId(),
      name,
      serialNumber,
      status: 'OFFLINE',
      currentTemp: null,
      currentHumidity: null,
      lastHeartbeat: new Date().toISOString(),
      apiKey: generateApiKey(),
      userId: 'user-001',
    };
    setDevices((prev) => [...prev, newDevice]);
    setThresholds((prev) => [
      ...prev,
      { deviceId: newDevice.id, ...defaultThresholds },
    ]);
    return newDevice;
  }

  function markAlertRead(id: string) {
    setAlerts((prev) => prev.map((a) => (a.id === id ? { ...a, isRead: true } : a)));
  }

  function markAllAlertsRead() {
    setAlerts((prev) => prev.map((a) => ({ ...a, isRead: true })));
  }

  function updateThreshold(threshold: DeviceThreshold) {
    setThresholds((prev) =>
      prev.map((t) => (t.deviceId === threshold.deviceId ? threshold : t))
    );
  }

  function addSection(name: string, backgroundImage: string): Section {
    const newSection: Section = {
      id: generateId(),
      name,
      backgroundImage,
      devicePositions: [],
      userId: 'user-001',
      createdAt: new Date().toISOString(),
    };
    setSections((prev) => [...prev, newSection]);
    return newSection;
  }

  function updateSection(section: Section) {
    setSections((prev) => prev.map((s) => (s.id === section.id ? section : s)));
  }

  function deleteSection(id: string) {
    setSections((prev) => prev.filter((s) => s.id !== id));
  }

  return (
    <AppDataContext.Provider
      value={{
        devices,
        alerts,
        thresholds,
        sections,
        addDevice,
        markAlertRead,
        markAllAlertsRead,
        updateThreshold,
        addSection,
        updateSection,
        deleteSection,
        unreadAlertsCount,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData() {
  const ctx = useContext(AppDataContext);
  if (!ctx) throw new Error('useAppData must be used within AppDataProvider');
  return ctx;
}
