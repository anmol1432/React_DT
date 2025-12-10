import { keepPreviousData, useQuery } from "@tanstack/react-query";
import { useMemo, useState } from "react";


interface TableColumn {
    field: string;
    headerName: string;
    width?: number;
    render?: (item: any) => React.ReactNode;
}

interface TableProps {
    data: any[];
    columns: TableColumn[];
    itemsPerPage?: number;
    currentPage: number;
    setCurrentPage: React.Dispatch<React.SetStateAction<number>>;
    manualPagination?: boolean;
    totalPages?: number;
}

const Table: React.FC<TableProps> = ({ 
    data = [], 
    columns = [], 
    itemsPerPage = 10, 
    currentPage, 
    setCurrentPage,
    manualPagination = false,
    totalPages: explicitTotalPages
}) => {

    const calculatedTotalPages = Math.ceil((data?.length || 0) / itemsPerPage);
    const totalPages = manualPagination ? (explicitTotalPages || 999) : calculatedTotalPages;
   
    const currentTableData = useMemo(() => {
        if (manualPagination) return data;
        if (!data) return [];
        const firstPageIndex = (currentPage - 1) * itemsPerPage;
        const lastPageIndex = firstPageIndex + itemsPerPage;
        return data.slice(firstPageIndex, lastPageIndex);
    }, [currentPage, data, itemsPerPage, manualPagination]);

    const goToNextPage = () => {
        setCurrentPage((prev: number) => prev + 1);
    };

    const goToPreviousPage = () => {
        setCurrentPage((prev: number) => Math.max(prev - 1, 1));
    };

    if (!columns || columns.length === 0) {
        return <div className="p-4 text-center text-gray-500">No columns defined</div>;
    }

    return (
        <div className="overflow-x-auto bg-white shadow-md rounded-lg">
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {columns.map((column, index) => (
                            <th
                                key={column.field || index}
                                scope="col"
                                className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                style={{ width: column.width }}
                            >
                                {column.headerName}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                    {currentTableData.map((item, rowIndex) => (
                        <tr key={item.id || rowIndex}>
                            {columns.map((column, colIndex) => (
                                <td key={`${rowIndex}-${column.field || colIndex}`} className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                                    {column.render ? column.render(item) : item[column.field]}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
            <div className="px-6 py-3 flex justify-between items-center border-t border-gray-200">
                <button
                    onClick={goToPreviousPage}
                    disabled={currentPage === 1}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50"
                >
                    Previous
                </button>
                <span className="text-sm text-gray-700">
                    Page {currentPage}
                </span>
                <button
                    onClick={goToNextPage}
                    disabled={manualPagination ? false : currentPage >= totalPages}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 disabled:opacity-50"
                >
                    Next
                </button>
            </div>
        </div>
    );
};

const DashboardTable: React.FC = () => {

    const [page, setPage] = useState(1)

     const fetchRecords = (_page = 1) => fetch("https://7q3k6vhat1.execute-api.ap-south-1.amazonaws.com/dev/profile", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({
                count: 10*_page,
                country_code: "en_IN",
                aadhar: true,
                dl: true,
                credit: true,
                debit: true,
                pan: true,
                passport: true,
                ssn: false,
            }),
        }).then((res) => res.json())

    const { isPending, isError, error, data, isFetching, isPlaceholderData } =
        useQuery({
            queryKey: ['projects', page],
            queryFn: () => fetchRecords(page),
            placeholderData: keepPreviousData,
            staleTime: 5 * 60 * 1000,
        })

    return (
        <div className="mt-8">
            <h3 className="text-lg font-medium mb-2">User List</h3>
            {isError && <div>Error: {error.message}</div>}
            {isPending || isFetching ? <div>Loading...</div> : <>
            {data && (
                 <Table 
                    data={data.data} 
                    columns={data.columns} 
                    itemsPerPage={10} 
                    currentPage={page}
                    setCurrentPage={setPage}
                    manualPagination={true}
                />
            )}
            </>}
            
        </div>
    );
};

export default DashboardTable