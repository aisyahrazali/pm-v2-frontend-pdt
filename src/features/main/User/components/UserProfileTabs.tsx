import React from 'react';
import { ProfileTab } from './ProfileTab';
import { Documents } from './Documents';
import { Notes } from './Notes';
import { ActivityLogs } from './ActivityLogs';

interface UserData {
  name?: string;
  email?: string;
  phone?: string;
  status?: string;
  siteId?: string;
  site?: string;
  employeeName?: string;
  employeeId?: string;
  role?: string;
  department?: string;
  createdAt?: string;
  joinDate?: string;
  residentName?: string;
  residentId?: string;
  relationship?: string;
  unitNumber?: string;
  moveInDate?: string;
  blockTower?: string;
  tenantName?: string;
  tenantId?: string;
  leaseType?: string;
  leaseStartDate?: string;
  leaseEndDate?: string;
  occupantName?: string;
  occupantId?: string;
  category?: string;
  registrationDate?: string;
  systemRole?: string;
  accessGroups?: string[];
  lastLogin?: string;
  accountCreated?: string;
  accessLevel?: string;
  division?: string;
}

interface UserProfileTabsProps {
  activeTab: string;
  userData: UserData;
  userType: 'user' | 'tenant' | 'occupant';
}

export function UserProfileTabs({ activeTab, userData, userType }: UserProfileTabsProps) {
  if (activeTab === 'profile') {
    return <ProfileTab userData={userData} userType={userType} />;
  }

  if (activeTab === 'documents') {
    return <Documents userData={userData} userType={userType} />;
  }

  if (activeTab === 'notes') {
    return <Notes userData={userData} userType={userType} />;
  }

  if (activeTab === 'activity') {
    return <ActivityLogs userData={userData} userType={userType} />;
  }

  return null;
}