import { useState, useEffect } from 'react';

interface GeolocationState {
  latitude: number | null;
  longitude: number | null;
  error: string | null;
}

export const useGeolocation = () => {
  const [geolocationState, setGeolocationState] = useState<GeolocationState>({
    latitude: null,
    longitude: null,
    error: null,
  });

  useEffect(() => {
    if (!navigator.geolocation) {
      setGeolocationState(prev => ({ ...prev, error: 'Geolocation is not supported by your browser' }));
      return;
    }

    const success = (position: GeolocationPosition) => {
      setGeolocationState({
        latitude: position.coords.latitude,
        longitude: position.coords.longitude,
        error: null,
      });
    };

    const error = () => {
      setGeolocationState(prev => ({ ...prev, error: 'Unable to retrieve location' }));
    };

    navigator.geolocation.getCurrentPosition(success, error);
  }, []);

  return geolocationState;
};