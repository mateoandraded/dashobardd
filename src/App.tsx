import { useState } from 'react';
import Grid from '@mui/material/Grid';
import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import useMediaQuery from '@mui/material/useMediaQuery';

import HeaderUI from './components/HeaderUI';
import AlertUI from './components/AlertUI';
import SelectorUI from './components/SelectorUI';
import IndicatorUI from './components/IndicatorUI';
import TableUI from './components/TableUI';
import ChartUI from './components/ChartUI';
import useFetchData from './hooks/useFetchData';

function App() {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    const { data, loading, error } = useFetchData(selectedOption);

    const isDesktop = useMediaQuery('(min-width:900px)');

    const hourlyLabels = data?.hourly.time.slice(0, 24).map((t) => t.split('T')[1]) ?? [];
    const hourlyTemperature = data?.hourly.temperature_2m.slice(0, 24) ?? [];
    const hourlyWindSpeed = data?.hourly.wind_speed_10m.slice(0, 24) ?? [];

    const indicatorValue = (value?: number, unit?: string) => {
        if (loading) return 'Cargando...';
        if (error) return 'Error';
        return value !== undefined ? `${value} ${unit ?? ''}` : 'N/D';
    };

    return (
        <Box sx={{ flexGrow: 1, p: 3 }}>
            <Grid container spacing={3} sx={{ alignItems: 'stretch' }}>

                <Grid size={12}>
                    <HeaderUI />
                </Grid>

                <Grid size={12} sx={{ display: 'flex', justifyContent: 'center' }}>
                    <AlertUI description="No se preveen lluvias" />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, md: 4 }}>
                    <SelectorUI onOptionSelect={setSelectedOption} />
                </Grid>
                <Grid size={{ xs: 6, sm: 3, md: 2 }}>
                    <IndicatorUI
                        title="Temperatura (2m)"
                        description={indicatorValue(
                            data?.current.temperature_2m,
                            data?.current_units.temperature_2m
                        )}
                    />
                </Grid>
                <Grid size={{ xs: 6, sm: 3, md: 2 }}>
                    <IndicatorUI
                        title="Temp. aparente"
                        description={indicatorValue(
                            data?.current.apparent_temperature,
                            data?.current_units.apparent_temperature
                        )}
                    />
                </Grid>
                <Grid size={{ xs: 6, sm: 3, md: 2 }}>
                    <IndicatorUI
                        title="Vel. del viento"
                        description={indicatorValue(
                            data?.current.wind_speed_10m,
                            data?.current_units.wind_speed_10m
                        )}
                    />
                </Grid>
                <Grid size={{ xs: 6, sm: 3, md: 2 }}>
                    <IndicatorUI
                        title="Humedad relativa"
                        description={indicatorValue(
                            data?.current.relative_humidity_2m,
                            data?.current_units.relative_humidity_2m
                        )}
                    />
                </Grid>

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

                <Grid size={{ xs: 12, md: 12 }}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        Información adicional
                    </Paper>
                </Grid>

            </Grid>
        </Box>
    );
}

export default App;
