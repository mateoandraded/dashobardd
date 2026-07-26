import { LineChart } from '@mui/x-charts/LineChart';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import Typography from '@mui/material/Typography';
import CircularProgress from '@mui/material/CircularProgress';

interface ChartConfig {
    loading: boolean;
    error: string | null;
    labels: string[];
    values1: number[];
    values2: number[];
    unit1?: string;
    unit2?: string;
}

export default function ChartUI(config: ChartConfig) {
    if (config.loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (config.error) {
        return <Alert severity="error">Error al cargar el gráfico: {config.error}</Alert>;
    }

    return (
        <Box sx={{ width: '100%' }}>
            <Typography variant="h6" component="p" sx={{ mb: 1 }}>
                Temperatura y viento por hora
            </Typography>
            <LineChart
                height={300}
                series={[
                    {
                        data: config.values1,
                        label: `Temperatura (${config.unit1 ?? ''})`,
                    },
                    {
                        data: config.values2,
                        label: `Viento (${config.unit2 ?? ''})`,
                    },
                ]}
                xAxis={[{ scaleType: 'point', data: config.labels }]}
            />
        </Box>
    );
}
