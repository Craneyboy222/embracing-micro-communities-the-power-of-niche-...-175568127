/* Address utilities */

import { Client } from '@googlemaps/google-maps-services-js';

const client = new Client();

export const geocodeAddress = async (address: string, apiKey: string): Promise<any> => {
  try {
    const response = await client.geocode({
      params: {
        address,
        key: apiKey
      }
    });
    return response.data.results;
  } catch (error) {
    console.error('Error geocoding address:', error);
    throw error;
  }
};

export const reverseGeocode = async (lat: number, lng: number, apiKey: string): Promise<any> => {
  try {
    const response = await client.reverseGeocode({
      params: {
        latlng: { lat, lng },
        key: apiKey
      }
    });
    return response.data.results;
  } catch (error) {
    console.error('Error reverse geocoding:', error);
    throw error;
  }
};