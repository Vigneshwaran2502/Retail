import React from 'react';
import { RetailTransaction } from '../types';

interface DataGridProps {
  data: RetailTransaction[];
}

const DataGrid: React.FC<DataGridProps> = ({ data }) => {
  return (
    <div className="p-6 h-full flex flex-col animate-in fade-in duration-500">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold text-gray-900">Raw Transaction Data</h2>
        <span className="text-sm text-gray-500">{data.length} records loaded</span>
      </div>
      
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden flex-1">
        <div className="overflow-x-auto h-full">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50 sticky top-0">
              <tr>
                {['Order ID', 'Date', 'Category', 'Product', 'Sales', 'Profit', 'Region'].map((h) => (
                  <th key={h} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {data.map((row) => (
                <tr key={row.id} className="hover:bg-gray-50 transition-colors">
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{row.id}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.date}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                    <span className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full 
                      ${row.category === 'Technology' ? 'bg-purple-100 text-purple-800' : 
                        row.category === 'Furniture' ? 'bg-amber-100 text-amber-800' : 'bg-blue-100 text-blue-800'}`}>
                      {row.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.productName}</td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">${row.sales.toFixed(2)}</td>
                  <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${row.profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    ${row.profit.toFixed(2)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">{row.region}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default DataGrid;
