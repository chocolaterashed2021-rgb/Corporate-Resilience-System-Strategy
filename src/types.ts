import React from 'react';

export interface EmployeeSatisfactionData {
  centerName: string;
  satisfactionScore: number;
  pressureLevel: number;
  employeeCount: number;
  icon: React.ReactNode;
  workload: number; // 0-100
  overtime: number; // hours per week
  performance: number; // 0-100
}

export interface ESIHistory {
  week: string;
  score: number;
}

export interface BurnoutRisk {
  centerName: string;
  riskLevel: 'Low' | 'Medium' | 'High' | 'Critical';
  predictionDate: string;
  burnoutScore: number;
}

export interface ResilienceMetrics {
  overall: number;
  operational: number;
  logistics: number;
  human: number;
  technical: number;
  financial: number;
  reputation: number;
  customsResilience: number;
}

export enum UserRole {
  DIRECTOR_GENERAL = 'DIRECTOR_GENERAL',
  EXECUTIVE_DIRECTOR = 'EXECUTIVE_DIRECTOR',
  DEPARTMENT_MANAGER = 'DEPARTMENT_MANAGER',
  CENTER_MANAGER = 'CENTER_MANAGER',
  EXECUTIVE = 'EXECUTIVE'
}

export interface UserInfo {
  name: string;
  role: UserRole;
  department?: string;
  center?: string;
}

export interface GlobalNews {
  id: string;
  title: string;
  summary: string;
  impactEconomy: string;
  impactDubaiCustoms: string;
  impactDepartments: string;
  impactCenters: string;
  timestamp: string;
  source: string;
  category: 'geopolitics' | 'economy' | 'trade' | 'technology';
}

export interface StrategicAlert {
  id: string;
  type: 'critical' | 'warning' | 'info';
  target: 'top_management' | 'departments' | 'centers' | 'all';
  message: string;
  timestamp: string;
}

export interface MetricDelta {
  overall: number;
  operational: number;
  logistics: number;
  human: number;
  technical: number;
  financial: number;
  reputation: number;
  customsResilience: number;
}

export interface MapHotspot {
  name: string;
  coords: [number, number];
  color: string;
  description?: string;
  impact?: string;
  impactAnalysis?: string;
  strategicRecommendation?: string;
  riskLevel?: string;
  economicImpact?: string;
}

export interface TradeRoute {
  name: string;
  path: [number, number][];
  impactLevel: 'Normal' | 'Moderate' | 'High' | 'Critical';
  economicImpact?: string;
}

export interface AppNotification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'warning' | 'error' | 'success';
  timestamp: string;
  read: boolean;
}
