import { Head } from '@inertiajs/react';
import { ReceiptText, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DataTableGlobal } from '@/components/data-table-global';
import { Button } from '@/components/ui/button';
import { table } from '@/routes';

type Row = {
    id: number;
    name: string;
    status: 'Active' | 'Inactive';
    amount: string;
    createdAt: string;
};

const initialData: Row[] = [
    { id: 1, name: 'Widget basic', status: 'Active', amount: '$19.99', createdAt: '2026-03-20' },
    { id: 2, name: 'Widget pro', status: 'Active', amount: '$49.99', createdAt: '2026-03-15' },
    { id: 3, name: 'Analytics suite', status: 'Inactive', amount: '$129.00', createdAt: '2026-03-01' },
    { id: 4, name: 'Support plan', status: 'Active', amount: '$9.99', createdAt: '2026-02-27' },
    { id: 5, name: 'Enterprise', status: 'Inactive', amount: '$599.00', createdAt: '2026-01-10' },
];

export default function TablesPage() {
    const [rows, setRows] = useState<Row[]>(initialData);
    const [page, setPage] = useState(1);
    const perPage = 5;

    const pagination = useMemo(() => {
        const total = rows.length;
        const lastPage = Math.max(1, Math.ceil(total / perPage));

        return {
            page,
            perPage,
            total,
            lastPage,
        };
    }, [rows, page]);

    const paginatedRows = useMemo(() => {
        const start = (page - 1) * perPage;

        return rows.slice(start, start + perPage);
    }, [rows, page]);

    const handlePaginationChange = (newPage: number) => {
        setPage(newPage);
    };

    const handleDelete = (id: number) => {
        setRows((prev) => prev.filter((row) => row.id !== id));
    };

    const columns = useMemo(
        () => [
            {
                header: 'ID',
                accessorKey: 'id',
            },
            {
                header: 'Name',
                accessorKey: 'name',
            },
            {
                header: 'Status',
                accessorKey: 'status',
            },
            {
                header: 'Amount',
                accessorKey: 'amount',
            },
            {
                header: 'Created',
                accessorKey: 'createdAt',
            },
            {
                header: 'Actions',
                cell: ({ row }: any) => (
                    <Button
                        variant="destructive"
                        size="sm"
                        onClick={() => handleDelete(row.original.id)}
                    >
                        <Trash2 className="size-4" />
                    </Button>
                ),
            },
        ],
        []
    );

    return (
        <>
            <Head title="Tables" />
            <div className="min-h-screen bg-slate-50">
                {/* Page Header */}
                <div className="bg-white border-b border-slate-200">
                    <div className="px-8 py-6">
                        <div className="flex items-center gap-3 mb-1">
                            <div className="flex items-center justify-center w-9 h-9 rounded-xl bg-blue-50 border border-blue-100">
                                <ReceiptText className="w-4.5 h-4.5 text-blue-600" />
                            </div>
                            <h1 className="text-xl font-semibold text-slate-800 tracking-tight">
                                Tables
                            </h1>
                        </div>
                        <p className="text-sm text-slate-500 ml-12">
                            List of all tables in the system you can use.
                        </p>
                    </div>
                </div>

                <hr />

                <div className="mt-5 space-y-5 p-5">
                    <div className="overflow-hidden rounded-xl border border-sidebar-border/70 bg-white p-4 shadow-sm dark:border-slate-800">
                        <DataTableGlobal
                            columns={columns}
                            data={paginatedRows}
                            serverPagination={pagination}
                            // routeName={table().url()}
                            onPaginationChange={handlePaginationChange}
                        />
                    </div>

                    <div className="text-sm text-slate-600 dark:text-slate-400">
                        Showing {paginatedRows.length} of {pagination.total} results
                    </div>
                </div>
            </div>
        </>
    );
}

TablesPage.layout = {
    breadcrumbs: [
        {
            title: 'Tables',
            href: table(),
        },
    ],
};

