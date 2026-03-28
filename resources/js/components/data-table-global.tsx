import { router } from "@inertiajs/react"
import {
    flexRender,
    getCoreRowModel,
    useReactTable,
} from "@tanstack/react-table"

import { TrendingDown } from "lucide-react"
import { DataTablePagination } from "@/components/data-table-pagination"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"

export function DataTableGlobal({
    columns = [],
    data = [],
    serverPagination = {
        page: 1,
        perPage: 10,
        total: 0,
        lastPage: 1
    },
    routeName,
    onPaginationChange: onPaginationChangeCallback,
}: any) {

    const table = useReactTable({
        data,
        columns,

        manualPagination: true,
        pageCount: serverPagination.lastPage,

        state: {
            pagination: {
                pageIndex: serverPagination.page - 1,
                pageSize: serverPagination.perPage,
            },
        },
        meta: { pagination: serverPagination },

        getCoreRowModel: getCoreRowModel(),

        onPaginationChange: (updater) => {
            const newState =
                typeof updater === "function"
                    ? updater({
                        pageIndex: serverPagination.page - 1,
                        pageSize: serverPagination.perPage,
                    })
                    : updater

            // Update callback untuk komponen luar (jika disediakan)
            if (typeof onPaginationChangeCallback === 'function') {
                onPaginationChangeCallback(newState.pageIndex + 1)
            }

            // ✅ Ambil query params yang ada dari URL
            const currentParams = new URLSearchParams(window.location.search)
            const params = Object.fromEntries(currentParams.entries())

            router.get(routeName, {
                ...params, // Preserve semua params yang ada
                page: newState.pageIndex + 1,
                perPage: newState.pageSize,
            })
        },
    })

    return (
        <div className="space-y-4">
            <style>{`
                @keyframes fadeSlideIn {
                    from { opacity: 0; transform: translateY(6px); }
                    to   { opacity: 1; transform: translateY(0); }
                }
                .dt-row-animate {
                    animation: fadeSlideIn 0.22s ease both;
                }
                .dt-row-animate:nth-child(1)  { animation-delay: 0.02s }
                .dt-row-animate:nth-child(2)  { animation-delay: 0.04s }
                .dt-row-animate:nth-child(3)  { animation-delay: 0.06s }
                .dt-row-animate:nth-child(4)  { animation-delay: 0.08s }
                .dt-row-animate:nth-child(5)  { animation-delay: 0.10s }
                .dt-row-animate:nth-child(6)  { animation-delay: 0.12s }
                .dt-row-animate:nth-child(7)  { animation-delay: 0.14s }
                .dt-row-animate:nth-child(8)  { animation-delay: 0.16s }
                .dt-row-animate:nth-child(9)  { animation-delay: 0.18s }
                .dt-row-animate:nth-child(10) { animation-delay: 0.20s }

                .dt-row:hover td {
                    background-color: rgba(59, 130, 246, 0.04);
                }
                .dt-row td:first-child { border-left: 2px solid transparent; }
                .dt-row:hover td:first-child { border-left-color: #3b82f6; }

                .dt-table-wrapper {
                    border-radius: 14px;
                    overflow: hidden;
                    border: 1px solid rgba(226, 232, 240, 0.8);
                    box-shadow:
                        0 1px 2px rgba(0,0,0,0.04),
                        0 4px 16px rgba(0,0,0,0.05),
                        inset 0 1px 0 rgba(255,255,255,0.9);
                    background: #ffffff;
                }

                .dark .dt-table-wrapper {
                    border-color: rgba(51, 65, 85, 0.7);
                    background: rgba(15, 23, 42, 0.8);
                    box-shadow:
                        0 1px 2px rgba(0,0,0,0.2),
                        0 4px 24px rgba(0,0,0,0.3),
                        inset 0 1px 0 rgba(255,255,255,0.04);
                }

                .dt-header-row th {
                    background: linear-gradient(180deg, #f8fafc 0%, #f1f5f9 100%);
                    color: #475569;
                    font-size: 11px;
                    font-weight: 700;
                    letter-spacing: 0.07em;
                    text-transform: uppercase;
                    border-bottom: 1px solid rgba(226, 232, 240, 0.9);
                    padding-top: 14px;
                    padding-bottom: 14px;
                }

                .dark .dt-header-row th {
                    background: linear-gradient(180deg, rgba(30, 41, 59, 0.95) 0%, rgba(15, 23, 42, 0.95) 100%);
                    color: #94a3b8;
                    border-bottom-color: rgba(51, 65, 85, 0.8);
                }

                .dt-row td {
                    font-size: 13.5px;
                    color: #334155;
                    border-bottom: 1px solid rgba(241, 245, 249, 0.9);
                    transition: background-color 0.15s ease, border-left-color 0.15s ease;
                    padding-top: 13px;
                    padding-bottom: 13px;
                }

                .dark .dt-row td {
                    color: #cbd5e1;
                    border-bottom-color: rgba(30, 41, 59, 0.8);
                }
                .dark .dt-row:hover td {
                    background-color: rgba(59, 130, 246, 0.07);
                }

                .dt-empty-cell {
                    padding: 56px 0;
                }
                .dt-empty-inner {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    gap: 10px;
                    color: #94a3b8;
                }
                .dt-empty-icon {
                    width: 40px;
                    height: 40px;
                    border-radius: 12px;
                    background: linear-gradient(135deg, #f1f5f9, #e2e8f0);
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    font-size: 20px;
                }
                .dt-empty-text {
                    font-size: 13px;
                    font-weight: 500;
                    letter-spacing: 0.01em;
                }
            `}</style>

            <div className="dt-table-wrapper">
                <Table>
                    <TableHeader>
                        {table.getHeaderGroups().map((hg) => (
                            <TableRow key={hg.id} className="dt-header-row hover:bg-transparent border-0">
                                {hg.headers.map((header) => (
                                    <TableHead key={header.id} className="px-7">
                                        {header.isPlaceholder
                                            ? null
                                            : flexRender(header.column.columnDef.header, header.getContext())}
                                    </TableHead>
                                ))}
                            </TableRow>
                        ))}
                    </TableHeader>

                    <TableBody>
                        {data.length ? (
                            table.getRowModel().rows.map((row) => (
                                <TableRow key={row.id} className="dt-row dt-row-animate border-0">
                                    {row.getVisibleCells().map((cell) => (
                                        <TableCell key={cell.id} className="px-7">
                                            {flexRender(cell.column.columnDef.cell, cell.getContext())}
                                        </TableCell>
                                    ))}
                                </TableRow>
                            ))
                        ) : (
                            <TableRow className="border-0 hover:bg-transparent">
                                <TableCell colSpan={columns.length} className="dt-empty-cell">
                                    <div className="flex flex-col items-center gap-2">
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center" style={{ background: 'linear-gradient(135deg, #f1f5f9, #e2e8f0)' }}>
                                            <TrendingDown className="w-5 h-5 text-slate-300" />
                                        </div>
                                        <p className="text-sm font-medium text-slate-500">Data not found</p>
                                        <p className="text-xs text-slate-400">Try to check your filters</p>
                                    </div>
                                </TableCell>
                            </TableRow>
                        )}
                    </TableBody>
                </Table>
            </div>

            <DataTablePagination table={table} />
        </div>
    )
}
