import React from 'react';

// Helper functions for Unit Detail components

export const getOccupancyStatusBadge = (status: string) => {
  const statusMap: Record<string, { label: string; className: string }> = {
    owner: {
      label: 'Owner',
      className: 'bg-green-50 text-green-700 border-green-200'
    },
    tenant: {
      label: 'Tenant',
      className: 'bg-blue-50 text-blue-700 border-blue-200'
    },
    vacant: {
      label: 'Vacant',
      className: 'bg-gray-50 text-gray-700 border-gray-200'
    },
    maintenance: {
      label: 'Under Maintenance',
      className: 'bg-yellow-50 text-yellow-700 border-yellow-200'
    }
  };

  return statusMap[status] || statusMap.vacant;
};

export const getStatusBadge = (status: string) => {
  const statusMap: Record<string, { variant: 'default' | 'secondary' | 'destructive' | 'outline', className: string }> = {
    Active: {
      variant: 'outline',
      className: 'bg-green-50 text-green-700 border-green-200 text-xs'
    },
    Inactive: {
      variant: 'outline', 
      className: 'bg-gray-50 text-gray-700 border-gray-200 text-xs'
    },
    Pending: {
      variant: 'outline',
      className: 'bg-yellow-50 text-yellow-700 border-yellow-200 text-xs'
    },
    Suspended: {
      variant: 'outline',
      className: 'bg-red-50 text-red-700 border-red-200 text-xs'
    }
  };

  const badgeInfo = statusMap[status] || statusMap.Active;
  
  // Return a Badge component with proper styling
  return React.createElement('span', {
    className: `inline-flex items-center rounded-md px-2 py-1 text-xs font-medium ring-1 ring-inset ${badgeInfo.className}`
  }, status);
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};

export const formatRecordingTime = (seconds: number): string => {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
};

export const getPriorityColor = (priority: string): string => {
  const priorityColors: Record<string, string> = {
    high: 'text-red-600',
    medium: 'text-orange-600',
    normal: 'text-blue-600',
    low: 'text-gray-600'
  };
  
  return priorityColors[priority] || priorityColors.normal;
};

export const getPriorityBadgeColor = (priority: string): string => {
  const priorityBadgeColors: Record<string, string> = {
    high: 'bg-red-50 text-red-700 border-red-200',
    medium: 'bg-orange-50 text-orange-700 border-orange-200',
    normal: 'bg-blue-50 text-blue-700 border-blue-200',
    low: 'bg-gray-50 text-gray-700 border-gray-200'
  };
  
  return priorityBadgeColors[priority] || priorityBadgeColors.normal;
};

export const formatDate = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  } catch {
    return dateString; // Return original string if parsing fails
  }
};

export const formatDateTime = (dateString: string): string => {
  try {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return dateString; // Return original string if parsing fails
  }
};

export const getPersonTypeIcon = (personType: string): string => {
  const typeIconMap: Record<string, string> = {
    'Unit Owner': '👤',
    'Unit Member': '👥',
    'Tenant': '🏠',
    'Employee': '💼',
    'Visitor': '👋',
    'Contractor': '🔧',
    'Delivery': '📦',
    'Service Staff': '🛠️',
    'Security': '🛡️',
    'Guest': '👤'
  };
  
  return typeIconMap[personType] || '👤';
};

export const getStatusColor = (status: string): string => {
  const statusColors: Record<string, string> = {
    Active: 'text-green-600',
    Inactive: 'text-gray-600',
    Pending: 'text-yellow-600',
    Suspended: 'text-red-600'
  };
  
  return statusColors[status] || statusColors.Active;
};

export const getStatusBadgeColor = (status: string): string => {
  const statusBadgeColors: Record<string, string> = {
    Active: 'bg-green-50 text-green-700 border-green-200',
    Inactive: 'bg-gray-50 text-gray-700 border-gray-200',
    Pending: 'bg-yellow-50 text-yellow-700 border-yellow-200',
    Suspended: 'bg-red-50 text-red-700 border-red-200'
  };
  
  return statusBadgeColors[status] || statusBadgeColors.Active;
};

export const getActivityTypeIcon = (type: string): string => {
  const activityIcons: Record<string, string> = {
    payment: '💳',
    maintenance: '🔧',
    visitor: '👋',
    owner_change: '🏠',
    document: '📄',
    system: '⚙️',
    security: '🛡️'
  };
  
  return activityIcons[type] || '📝';
};

export const truncateText = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.substring(0, maxLength) + '...';
};

export const isValidEmail = (email: string): boolean => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

export const isValidPhone = (phone: string): boolean => {
  // Malaysian phone number format validation
  const phoneRegex = /^(\+?6?01)[0-46-9]-*[0-9]{7,8}$/;
  return phoneRegex.test(phone.replace(/\s/g, ''));
};

export const formatPhoneNumber = (phone: string): string => {
  // Format Malaysian phone numbers
  const cleaned = phone.replace(/\D/g, '');
  
  if (cleaned.startsWith('60')) {
    // International format
    const formatted = cleaned.replace(/^60/, '+60 ');
    if (formatted.length === 14) {
      return formatted.replace(/(\+60 \d{2})(\d{3})(\d{4})/, '$1-$2 $3');
    }
  } else if (cleaned.startsWith('01')) {
    // Local format
    if (cleaned.length === 10 || cleaned.length === 11) {
      return cleaned.replace(/(\d{3})(\d{3})(\d{4})/, '$1-$2 $3');
    }
  }
  
  return phone; // Return original if format doesn't match
};

export const calculateDuration = (startDate: string, endDate?: string): string => {
  try {
    const start = new Date(startDate);
    const end = endDate ? new Date(endDate) : new Date();
    
    const diffTime = Math.abs(end.getTime() - start.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    const years = Math.floor(diffDays / 365);
    const months = Math.floor((diffDays % 365) / 30);
    const days = diffDays % 30;
    
    let duration = '';
    if (years > 0) duration += `${years} year${years > 1 ? 's' : ''} `;
    if (months > 0) duration += `${months} month${months > 1 ? 's' : ''} `;
    if (days > 0) duration += `${days} day${days > 1 ? 's' : ''}`;
    
    return duration.trim() || '0 days';
  } catch {
    return 'Invalid date';
  }
};