import { useState, useEffect } from 'react';
import type { OpenMeteoResponse } from '../types/DashboardTypes';

const CITY_COORDS: Record<string, { latitude: number; longitude: number }> = {
    'Guayaquil': { latitude: -2.1962, longitude: -79.8862 },
    'Quito': { latitude: -0.2299, longitude: -78.5249 },
    'Manta': { latitude: -0.9677, longitude: -80.7089 },
    'Cuenca': { latitude: -2.9001, longitude: -79.0059 },
};

export default function useFetchData(selectedOption: string | null) {
    const [data, setData] = useState<OpenMeteoResponse | null>(null);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const cityConfig =
            selectedOption != null ? CITY_COORDS[selectedOption] : CITY_COORDS['Guayaquil'];

        if (!cityConfig) {
            setError(`Ciudad no reconocida: ${selectedOption}`);
            setLoading(false);
            return;
        }

        const URL =
            `https://api.open-meteo.com/v1/forecast?latitude=${cityConfig.latitude}&longitude=${cityConfig.longitude}` +
            '&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m' +
            '&hourly=temperature_2m,wind_speed_10m' +
            '&timezone=America%2FChicago';

        let ignore = false;

        const fetchData = async () => {
            setLoading(true);
            setError(null);
            try {
                const response = await fetch(URL);
                if (!response.ok) {
                    throw new Error(`Error HTTP ${response.status}: ${response.statusText}`);
                }
                const result: OpenMeteoResponse = await response.json();
                if (!ignore) setData(result);
            } catch (err) {
                if (!ignore) {
                    setError(
                        err instanceof Error ? err.message : 'Error desconocido al obtener los datos'
                    );
                }
            } finally {
                if (!ignore) setLoading(false);
            }
        };

        fetchData();

        return () => {
            ignore = true;
        };
    }, [selectedOption]);

    return { data, loading, error };
}
