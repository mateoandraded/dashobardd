import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';
import useMediaQuery from '@mui/material/useMediaQuery';

import HeaderUI from './components/HeaderUI';
import AlertUI from './components/AlertUI';
import SelectorUI from './components/SelectorUI';
import IndicatorUI from './components/IndicatorUI';
import TableUI from './components/TableUI';
import ChartUI from './components/ChartUI';
import useFetchData from './hooks/useFetchData';

/**
 * Componente principal de la aplicación Dashboard
 * 
 * Utiliza el hook useFetchData para obtener datos del clima
 * Maneja tres estados principales:
 * - data: Datos del clima obtenidos de la API
 * - loading: Indica si se están cargando los datos
 * - error: Mensaje de error si algo falla
 */
function App() {
	// Estado para la ciudad seleccionada
	const [selectedOption, setSelectedOption] = useState<string | null>(null);

	// Hook personalizado para obtener datos del clima
	// Retorna: { data, loading, error }
	const { data, loading, error } = useFetchData(selectedOption);

	// Verificar si es dispositivo desktop para mostrar gráficos y tabla
	const isDesktop = useMediaQuery('(min-width:900px)');

	// Extraer datos horarios si existen
	const hourlyLabels = data?.hourly.time.slice(0, 24).map((t) => t.split('T')[1]) ?? [];
	const hourlyTemperature = data?.hourly.temperature_2m.slice(0, 24) ?? [];
	const hourlyWindSpeed = data?.hourly.wind_speed_10m.slice(0, 24) ?? [];

	/**
	 * Función auxiliar para formatear valores de indicadores
	 * Retorna el estado apropiado según el estado de carga/error
	 */
	const indicatorValue = (value?: number, unit?: string): string => {
		if (loading) return 'Cargando...';
		if (error) return 'Error al cargar';
		return value !== undefined ? `${value} ${unit ?? ''}` : 'N/D';
	};

	return (
		<Box sx={{ flexGrow: 1, p: 3 }}>
			<Grid container spacing={3} sx={{ alignItems: 'stretch' }}>

				{/* Header */}
				<Grid size={12}>
					<HeaderUI />
				</Grid>

				{/* Alerta de error global */}
				{error && (
					<Grid size={12} sx={{ display: 'flex', justifyContent: 'center' }}>
						<Alert severity="error" sx={{ width: '100%' }}>
							<strong>Error al obtener datos del clima:</strong> {error}
						</Alert>
					</Grid>
				)}

				{/* Alerta de estado */}
				{!error && (
					<Grid size={12} sx={{ display: 'flex', justifyContent: 'center' }}>
						<AlertUI description="No se prevén lluvias" />
					</Grid>
				)}

				{/* Selector de ciudad */}
				<Grid size={{ xs: 12, sm: 6, md: 4 }}>
					<SelectorUI onOptionSelect={setSelectedOption} />
				</Grid>

				{/* Indicador de Temperatura */}
				<Grid size={{ xs: 6, sm: 3, md: 2 }}>
					<IndicatorUI
						title="Temperatura (2m)"
						description={indicatorValue(
							data?.current.temperature_2m,
							data?.current_units.temperature_2m
						)}
					/>
				</Grid>

				{/* Indicador de Temperatura Aparente */}
				<Grid size={{ xs: 6, sm: 3, md: 2 }}>
					<IndicatorUI
						title="Temp. aparente"
						description={indicatorValue(
							data?.current.apparent_temperature,
							data?.current_units.apparent_temperature
						)}
					/>
				</Grid>

				{/* Indicador de Velocidad del Viento */}
				<Grid size={{ xs: 6, sm: 3, md: 2 }}>
					<IndicatorUI
						title="Vel. del viento"
						description={indicatorValue(
							data?.current.wind_speed_10m,
							data?.current_units.wind_speed_10m
						)}
					/>
				</Grid>

				{/* Indicador de Humedad Relativa */}
				<Grid size={{ xs: 6, sm: 3, md: 2 }}>
					<IndicatorUI
						title="Humedad relativa"
						description={indicatorValue(
							data?.current.relative_humidity_2m,
							data?.current_units.relative_humidity_2m
						)}
					/>
				</Grid>

				{/* Gráfico de temperatura y viento por hora (solo en desktop) */}
				{isDesktop && (
					<Grid size={{ xs: 12, md: 6 }}>
						<ChartUI
							loading={loading}
							error={error}
							labels={hourlyLabels}
							values1={hourlyTemperature}
							values2={hourlyWindSpeed}
							unit1={data?.hourly_units.temperature_2m}
							unit2={data?.hourly_units.wind_speed_10m}
						/>
					</Grid>
				)}

				{/* Tabla de datos horarios (solo en desktop) */}
				{isDesktop && (
					<Grid size={{ xs: 12, md: 6 }}>
						<TableUI
							loading={loading}
							error={error}
							labels={hourlyLabels}
							values1={hourlyTemperature}
							values2={hourlyWindSpeed}
							unit1={data?.hourly_units.temperature_2m}
							unit2={data?.hourly_units.wind_speed_10m}
						/>
					</Grid>
				)}

				{/* Información adicional */}
				<Grid size={{ xs: 12, md: 12 }}>
					<Paper sx={{ p: 2, textAlign: 'center' }}>
						{loading && (
							<Box sx={{ display: 'flex', justifyContent: 'center', gap: 2, alignItems: 'center' }}>
								<CircularProgress size={24} />
								<span>Cargando información adicional...</span>
							</Box>
						)}
						{error && (
							<span>No hay información adicional disponible en este momento</span>
						)}
						{!loading && !error && (
							<span>Información del clima disponible</span>
						)}
					</Paper>
				</Grid>

			</Grid>
		</Box>
	);
}

export default App;