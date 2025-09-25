import { type DayHours, type WeeklyHours } from '../../../../components/ui/weekly-hours-input';
import { DEFAULT_WEEKLY_HOURS, MALAYSIAN_STATES } from '../assets/Site.constants';

// URL validation
export const validateUrl = (url: string): boolean => {
  if (!url.trim()) return true;
  try {
    if (!url.startsWith('http://') && !url.startsWith('https://')) {
      return false;
    }
    new URL(url);
    return true;
  } catch {
    return false;
  }
};

// Convert hours string to WeeklyHours format
export const convertToWeeklyHours = (operationHours: any): WeeklyHours => {
  if (!operationHours) return DEFAULT_WEEKLY_HOURS;

  const convertDayHours = (dayStr: string): DayHours => {
    if (!dayStr || dayStr === 'Closed') {
      return { isOpen: false, timeslots: [] };
    }

    if (dayStr === '24/7 Service' || dayStr === '24/7 Access') {
      return {
        isOpen: true,
        timeslots: [{ id: crypto.randomUUID(), startTime: "00:00", endTime: "23:59" }]
      };
    }

    // Parse time range like "9:00 AM - 6:00 PM"
    const timeMatch = dayStr.match(/(\d{1,2}):(\d{2})\s*(AM|PM)?\s*-\s*(\d{1,2}):(\d{2})\s*(AM|PM)?/i);
    if (timeMatch) {
      let [, startHour, startMin, startPeriod, endHour, endMin, endPeriod] = timeMatch;

      // Convert to 24-hour format
      let start24 = parseInt(startHour);
      let end24 = parseInt(endHour);

      if (startPeriod?.toLowerCase() === 'pm' && start24 !== 12) start24 += 12;
      if (startPeriod?.toLowerCase() === 'am' && start24 === 12) start24 = 0;
      if (endPeriod?.toLowerCase() === 'pm' && end24 !== 12) end24 += 12;
      if (endPeriod?.toLowerCase() === 'am' && end24 === 12) end24 = 0;

      return {
        isOpen: true,
        timeslots: [{
          id: crypto.randomUUID(),
          startTime: `${start24.toString().padStart(2, '0')}:${startMin}`,
          endTime: `${end24.toString().padStart(2, '0')}:${endMin}`
        }]
      };
    }

    return {
      isOpen: true,
      timeslots: [{ id: crypto.randomUUID(), startTime: "09:00", endTime: "17:00" }]
    };
  };

  return {
    monday: convertDayHours(operationHours.monday),
    tuesday: convertDayHours(operationHours.tuesday),
    wednesday: convertDayHours(operationHours.wednesday),
    thursday: convertDayHours(operationHours.thursday),
    friday: convertDayHours(operationHours.friday),
    saturday: convertDayHours(operationHours.saturday),
    sunday: convertDayHours(operationHours.sunday),
    breakHours: {
      isEnabled: operationHours.breakTime && operationHours.breakTime !== 'N/A',
      startTime: "12:00",
      endTime: "13:00"
    }
  };
};

// Parse Malaysian address components
export const parseAddress = (address: string) => {
  const addressParts = address ? address.split(', ') : [];

  let city = '';
  let state = '';
  let postalCode = '';
  let cleanAddress = address || '';

  // Find the state in the address parts
  for (const part of addressParts) {
    for (const stateOption of MALAYSIAN_STATES) {
      if (part.toLowerCase().includes(stateOption.value.toLowerCase())) {
        state = stateOption.value;
        break;
      }
    }
    if (state) break;
  }

  // Extract postal code and city
  const postalCityMatch = address.match(/(\d{5})\s+([^,]+)/);
  if (postalCityMatch) {
    postalCode = postalCityMatch[1];
    if (!state) {
      const cityPart = postalCityMatch[2].trim();
      const isState = MALAYSIAN_STATES.some(s => s.value === cityPart);
      if (isState) {
        state = cityPart;
      } else {
        city = cityPart;
      }
    }
  }

  // If no city found, try to extract from address
  if (!city && addressParts.length > 1) {
    city = addressParts[addressParts.length - 2].replace(/\d{5}\s*/, '').trim();
  }

  // Clean up address by removing city, state, country parts
  cleanAddress = addressParts[0] || address;

  return { city, state, postalCode, address: cleanAddress };
};

// Generate map URL for location preview
export const generateMapUrl = (formData: any) => {
  const { address, city, state, postalCode } = formData;

  let query = '';

  if (city && state) {
    query = `${city}, ${state}`;
    if (address) {
      query = `${address}, ${query}`;
    }
    if (postalCode) {
      query = `${query} ${postalCode}`;
    }
  } else if (address && city) {
    query = `${address}, ${city}`;
    if (postalCode) {
      query = `${query} ${postalCode}`;
    }
  } else if (city) {
    query = city;
    if (postalCode) {
      query = `${query} ${postalCode}`;
    }
  }

  if (query) {
    query = `${query}, Malaysia`;
  }

  return query;
};

// Create Google Maps embed URL
export const getMapEmbedUrl = (formData: any) => {
  const query = generateMapUrl(formData);
  if (!query) return '';

  const encodedQuery = encodeURIComponent(query);
  return `https://maps.google.com/maps?q=${encodedQuery}&t=&z=15&ie=UTF8&iwloc=&output=embed`;
};

// Check if map should be shown
export const shouldShowMap = (formData: any) => {
  return (formData.city.trim() && formData.state) ||
    (formData.address.trim() && formData.city.trim());
};

// Auto-generate abbreviation from site name
export const generateAbbreviation = (siteName: string): string => {
  const words = siteName.trim().split(/\s+/);
  let abbreviation = "";

  if (words.length === 1) {
    abbreviation = words[0].substring(0, 3).toUpperCase();
  } else if (words.length === 2) {
    abbreviation = (words[0].substring(0, 2) + words[1].substring(0, 2)).toUpperCase();
  } else if (words.length >= 3) {
    abbreviation = words.slice(0, 4).map(word => word[0]).join("").toUpperCase();
  }

  return abbreviation;
};

// Site type color helper
export const getSiteTypeColor = (type: string) => {
  switch (type) {
    case 'Residential':
      return 'bg-blue-100 text-blue-800 border-blue-200';
    case 'Commercial':
      return 'bg-green-100 text-green-800 border-green-200';
    case 'Mixed Development':
      return 'bg-purple-100 text-purple-800 border-purple-200';
    case 'Industrial':
      return 'bg-orange-100 text-orange-800 border-orange-200';
    case 'Institutional':
      return 'bg-cyan-100 text-cyan-800 border-cyan-200';
    case 'Township':
      return 'bg-pink-100 text-pink-800 border-pink-200';
    default:
      return 'bg-gray-100 text-gray-800 border-gray-200';
  }
};

// Export functions for different formats
export const exportToCSV = (data: any[], filename: string) => {
  const headers = ['Site ID', 'Site Name', 'Abbreviation', 'Address', 'Site Type', 'Total Properties', 'Status'];
  const csvContent = [
    headers.join(','),
    ...data.map(site => [
      site.siteId,
      `"${site.siteName}"`,
      site.abbreviation,
      `"${site.address}"`,
      site.siteType,
      site.totalProperties,
      site.status
    ].join(','))
  ].join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToExcel = (data: any[], filename: string) => {
  const headers = ['Site ID', 'Site Name', 'Abbreviation', 'Address', 'Site Type', 'Total Properties', 'Status'];
  const tsvContent = [
    headers.join('\t'),
    ...data.map(site => [
      site.siteId,
      site.siteName,
      site.abbreviation,
      site.address,
      site.siteType,
      site.totalProperties,
      site.status
    ].join('\t'))
  ].join('\n');

  const blob = new Blob([tsvContent], { type: 'application/vnd.ms-excel;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export const exportToPDF = (data: any[], filename: string) => {
  const htmlContent = `
    <!DOCTYPE html>
    <html>
    <head>
      <title>Sites Export</title>
      <style>
        body { font-family: Arial, sans-serif; margin: 20px; font-size: 12px; }
        h1 { color: #2B7FFF; margin-bottom: 20px; }
        table { width: 100%; border-collapse: collapse; margin-top: 10px; }
        th, td { border: 1px solid #ddd; padding: 8px; text-align: left; }
        th { background-color: #f8fafc; font-weight: bold; }
        tr:nth-child(even) { background-color: #f9f9f9; }
        .status-active { color: #10b981; font-weight: bold; }
        .status-inactive { color: #ef4444; font-weight: bold; }
      </style>
    </head>
    <body>
      <h1>Site Management Export</h1>
      <p>Export Date: ${new Date().toLocaleDateString('en-MY', { day: '2-digit', month: '2-digit', year: 'numeric' })}</p>
      <p>Total Sites: ${data.length}</p>
      <table>
        <thead>
          <tr>
            <th>Site ID</th>
            <th>Site Name</th>
            <th>Abbreviation</th>
            <th>Address</th>
            <th>Site Type</th>
            <th>Properties</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          ${data.map(site => `
            <tr>
              <td>${site.siteId}</td>
              <td>${site.siteName}</td>
              <td>${site.abbreviation}</td>
              <td>${site.address}</td>
              <td>${site.siteType}</td>
              <td>${site.totalProperties.toLocaleString()}</td>
              <td class="status-${site.status.toLowerCase()}">${site.status}</td>
            </tr>
          `).join('')}
        </tbody>
      </table>
    </body>
    </html>
  `;

  const blob = new Blob([htmlContent], { type: 'text/html;charset=utf-8;' });
  const link = document.createElement('a');
  const url = URL.createObjectURL(blob);
  link.setAttribute('href', url);
  link.setAttribute('download', filename);
  link.style.visibility = 'hidden';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};