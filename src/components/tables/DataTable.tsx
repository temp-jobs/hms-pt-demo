'use client';

import { useMemo } from 'react';
import {
  MaterialReactTable,
  useMaterialReactTable,
  type MRT_ColumnDef,
  type MRT_RowData,
} from 'material-react-table';
import { Box } from '@mui/material';
import { COLORS, BORDER_RADIUS } from '@/constants';

interface DataTableProps<T extends MRT_RowData> {
  columns: MRT_ColumnDef<T>[];
  data: T[];
  enableRowActions?: boolean;
  renderRowActions?: (props: { row: { original: T } }) => React.ReactNode;
  isLoading?: boolean;
  onExport?: () => void;
}

export default function DataTable<T extends MRT_RowData>({
  columns, data, enableRowActions, renderRowActions, isLoading,
}: DataTableProps<T>) {
  const table = useMaterialReactTable({
    columns,
    data,
    enableRowActions: enableRowActions ?? Boolean(renderRowActions),
    renderRowActions: renderRowActions
      ? ({ row }) => renderRowActions({ row })
      : undefined,
    positionActionsColumn: 'last',
    enableColumnFilters: true,
    enableGlobalFilter: true,
    enableSorting: true,
    enablePagination: true,
    initialState: { pagination: { pageSize: 10, pageIndex: 0 }, density: 'compact' },
    muiTablePaperProps: {
      elevation: 0,
      sx: { border: `1px solid ${COLORS.border}`, borderRadius: `${BORDER_RADIUS.table}px` },
    },
    muiTableHeadCellProps: {
      sx: { fontWeight: 600, bgcolor: COLORS.background, fontSize: '0.8125rem' },
    },
    muiTableBodyCellProps: {
      sx: { fontSize: '0.8125rem' },
    },
    muiPaginationProps: { rowsPerPageOptions: [10, 25, 50] },
    state: { isLoading },
  });

  return (
    <Box>
      <MaterialReactTable table={table} />
    </Box>
  );
}

export function useTableColumns<T extends MRT_RowData>(columns: MRT_ColumnDef<T>[]) {
  return useMemo(() => columns, [columns]);
}
