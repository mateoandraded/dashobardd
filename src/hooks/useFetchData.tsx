import { useState, useEffect } from 'react';
import type { OpenMeteoResponse } from '../types/DashboardTypes';

/**
 * Interfaz genérica para las coordenadas de ciudades
 */
interface CityCoords {
	latitude: number;
	longitude: number;
}

/**
 * Diccionario de ciudades con sus coordenadas
 */
const CITY_COORDS: Record<string, CityCoords> = {
	'Guayaquil': { latitude: -2.1962, longitude: -79.8862 },
	'Quito': { latitude: -0.2299, longitude: -78.5249 },
	'Manta': { latitude: -0.9677, longitude: -80.7089 },
	'Cuenca': { latitude: -2.9001, longitude: -79.0059 },
};

/**
 * Interfaz para la respuesta del hook
 */
interface UseFetchDataResponse {
	data: OpenMeteoResponse | null;
	loading: boolean;
	error: string | null;
}

/**
 * Hook personalizado para obtener datos del clima desde Open-Meteo API
 * 
 * Este hook maneja tres estados importantes:
 * - data: Los datos obtenidos de la API (nulo mientras se carga)
 * - loading: Indica si la solicitud está en progreso
 * - error: Contiene el mensaje de error si algo falla
 * 
 * @param selectedOption - Ciudad seleccionada por el usuario (null usa Guayaquil como default)
 * @returns Objeto con data, loading y error
 * 
 * @example
 * const { data, loading, error } = useFetchData('Quito');
 * 
 * if (loading) return <div>Cargando datos...</div>;
 * if (error) return <div>Error: {error}</div>;
 * if (data) return <div>Temperatura: {data.current.temperature_2m}°</div>;
 */
function useFetchData(selectedOption: string | null): UseFetchDataResponse {
	const [data, setData] = useState<OpenMeteoResponse | null>(null);
	const [loading, setLoading] = useState<boolean>(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		// Obtener configuración de la ciudad seleccionada
		const cityConfig = 
			selectedOption != null 
				? CITY_COORDS[selectedOption] 
				: CITY_COORDS['Guayaquil'];

		// Validar que la ciudad exista
		if (!cityConfig) {
			setError(`Ciudad no reconocida: ${selectedOption}`);
			setLoading(false);
			setData(null);
			return;
		}

		// Construir URL de la API
		const URL = 
			`https://api.open-meteo.com/v1/forecast?latitude=${cityConfig.latitude}&longitude=${cityConfig.longitude}` +
			'&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m' +
			'&hourly=temperature_2m,wind_speed_10m' +
			'&timezone=America%2FChicago';

		// Variable para limpiar solicitudes pendientes si el componente se desmonta
		let isMounted = true;

		/**
		 * Función asincrónica para obtener datos del API
		 */
		const fetchData = async (): Promise<void> => {
			try {
				// Establecer estado inicial de carga
				setLoading(true);
				setError(null);

				// Realizar solicitud HTTP
				const response = await fetch(URL);

				// Verificar si la respuesta fue exitosa
				if (!response.ok) {
					throw new Error(
						`Error HTTP ${response.status}: ${response.statusText}`
					);
				}

				// Parsear datos JSON
				const result: OpenMeteoResponse = await response.json();

				// Solo actualizar estado si el componente sigue montado
				if (isMounted) {
					setData(result);
					setError(null);
				}
			} catch (err) {
				// Manejar errores
				if (isMounted) {
					const errorMessage = 
						err instanceof Error 
							? err.message 
							: 'Error desconocido al obtener los datos del clima';
					setError(errorMessage);
					setData(null);
				}
			} finally {
				// Finalizar carga
				if (isMounted) {
					setLoading(false);
				}
			}
		};

		// Ejecutar función de obtención de datos
		fetchData();

		// Cleanup: limpiar bandera cuando el componente se desmonte
		return () => {
			isMounted = false;
		};
	}, [selectedOption]); // Re-ejecutar cuando la ciudad seleccionada cambie

	return { data, loading, error };
}

export default useFetchData;