import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import Typography from '@mui/material/Typography';

interface IndicatorConfig {
    title: string;
    description: string;
}

export default function IndicatorUI(config: IndicatorConfig) {
    return (
        <Card sx={{ width: '100%' }}>
            <CardContent>
                <Typography variant="subtitle1" component="div" noWrap>
                    {config.title}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 'bold', mt: 1 }} noWrap>
                    {config.description}
                </Typography>
            </CardContent>
        </Card>
    );
}
