export const API_BASE_URL = 'https://api.medconnect.app/v1';

export const MEDICAL_SPECIALTIES = [
  'General Medicine',
  'Pediatrics',
  'Dermatology',
  'Gynaecology',
  'Cardiology',
  'Orthopaedics'
];

export const INDIAN_STATES = [
  'Andhra Pradesh',
  'Bihar',
  'Delhi',
  'Gujarat',
  'Karnataka',
  'Maharashtra',
  'Tamil Nadu',
  'Telangana',
  'Uttar Pradesh',
  'West Bengal'
];

export const POPULAR_DISTRICTS: Record<string, string[]> = {
  'Maharashtra': ['Pune', 'Nagpur', 'Nashik', 'Aurangabad', 'Thane'],
  'Telangana': ['Hyderabad', 'Warangal', 'Nizamabad', 'Khammam', 'Karimnagar'],
  'Tamil Nadu': ['Chennai', 'Coimbatore', 'Madurai', 'Trichy', 'Salem'],
  'West Bengal': ['Kolkata', 'Howrah', 'Darjeeling', 'Asansol', 'Hooghly']
};
