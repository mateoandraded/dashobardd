import { DataGrid } from '@mui/x-data-grid';
import type { GridColDef } from '@mui/x-data-grid';
import Box from '@mui/material/Box';
import Alert from '@mui/material/Alert';
import CircularProgress from '@mui/material/CircularProgress';

interface TableConfig {
    loading: boolean;
    error: string | null;
    labels: string[];
    values1: number[];
    values2: number[];
    unit1?: string;
    unit2?: string;
}

interface RowData {
    id: number;
    label: string;
    value1: number;
    value2: number;
    summary: string;
}

function combineArrays(
    arrLabels: string[],
    arrValues1: number[],
    arrValues2: number[],
    unit1: string,
    unit2: string
): RowData[] {
    return arrLabels.map((label, index) => ({
        id: index,
        label: label,
        value1: arrValues1[index],
        value2: arrValues2[index],
        summary: `A las ${label} hay ${arrValues1[index]} ${unit1} y viento de ${arrValues2[index]} ${unit2}`,
    }));
}

const columns: GridColDef[] = [
    { field: 'id', headerName: 'ID', width: 60 },
    { field: 'label', headerName: 'Hora', flex: 1, minWidth: 80 },
    { field: 'value1', headerName: 'Temperatura', flex: 1, minWidth: 110 },
    { field: 'value2', headerName: 'Viento', flex: 1, minWidth: 90 },
    { field: 'summary', headerName: 'Resumen', flex: 3, minWidth: 220 },
];

export default function TableUI(config: TableConfig) {
    if (config.loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', p: 4 }}>
                <CircularProgress />
            </Box>
        );
    }

    if (config.error) {
        return <Alert severity="error">Error al cargar la tabla: {config.error}</Alert>;
    }

    const rows = combineArrays(
        config.labels,
        config.values1,
        config.values2,
        config.unit1 ?? '',
        config.unit2 ?? ''
    );

    return (
        <Box sx={{ height: 350, width: '100%' }}>
            <DataGrid
                rows={rows}
                columns={columns}
                initialState={{
                    pagination: {
                        paginationModel: { page: 0, pageSize: 5 },
                    },
                }}
                pageSizeOptions={[5, 10]}
            />
        </Box>
    );
}
