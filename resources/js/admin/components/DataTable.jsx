import React from 'react';
import { Pencil, Trash2 } from 'lucide-react';

const DataTable = ({ columns, data, onEdit, onDelete, loading }) => {
    if (loading) {
        return <div className="p-8 text-center text-gray-500">Đang tải dữ liệu...</div>;
    }

    if (!data || data.length === 0) {
        return <div className="p-8 text-center text-gray-500">Chưa có dữ liệu.</div>;
    }

    return (
        <div className="overflow-x-auto bg-white rounded-lg shadow border border-gray-200">
            <table className="w-full text-sm text-left">
                <thead className="bg-gray-50 text-gray-700 uppercase border-b">
                    <tr>
                        {columns.map((col, idx) => (
                            <th key={idx} className="px-6 py-3 font-semibold">{col.label}</th>
                        ))}
                        <th className="px-6 py-3 text-right font-semibold w-24">Thao tác</th>
                    </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                    {data.map((row, rowIdx) => (
                        <tr key={rowIdx} className="hover:bg-gray-50 transition-colors">
                            {columns.map((col, colIdx) => (
                                <td key={colIdx} className="px-6 py-4">
                                    {col.render ? col.render(row) : row[col.key]}
                                </td>
                            ))}
                            <td className="px-6 py-4 text-right flex justify-end gap-2">
                                {onEdit && (
                                    <button onClick={() => onEdit(row)} className="text-blue-600 hover:text-blue-800 p-1 bg-blue-50 rounded">
                                        <Pencil size={16} />
                                    </button>
                                )}
                                {onDelete && (
                                    <button onClick={() => onDelete(row)} className="text-red-600 hover:text-red-800 p-1 bg-red-50 rounded">
                                        <Trash2 size={16} />
                                    </button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default DataTable;
