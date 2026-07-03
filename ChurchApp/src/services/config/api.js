const SERVER_URL = 'http://13.207.222.213';

const isWeb =
  typeof window !== 'undefined' &&
  window.location &&
  window.location.origin;

export const API_BASE_URL = `${isWeb ? window.location.origin : SERVER_URL}/api`;

export const FILE_BASE_URL = API_BASE_URL.replace('/api', '');
