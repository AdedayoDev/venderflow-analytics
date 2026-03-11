/**
 * Top Products Table Component
 */
import React from "react";
import { motion } from "framer-motion";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Card } from "../ui/Card";
import { TopProduct } from "../../data/mockAnalytics";
import { formatCurrency, formatNumber } from "../../utils/formatting";

interface TopProductsTableProps {
  products: TopProduct[];
}

export const TopProductsTable: React.FC<TopProductsTableProps> = ({
  products,
}) => {
  return (
    <Card>
      <div className='flex items-center justify-between mb-4'>
        <h3 className='text-lg font-semibold text-white'>Top Products</h3>
        <button className='text-sm text-vendorflow-accent hover:text-white transition-colors'>
          View All →
        </button>
      </div>

      <div className='overflow-x-auto'>
        <table className='w-full'>
          <thead>
            <tr className='border-b border-vendorflow-border'>
              <th className='text-left py-3 px-2 text-sm font-semibold text-vendorflow-border'>
                Product
              </th>
              <th className='text-right py-3 px-2 text-sm font-semibold text-vendorflow-border'>
                Revenue
              </th>
              <th className='text-right py-3 px-2 text-sm font-semibold text-vendorflow-border'>
                Orders
              </th>
              <th className='text-right py-3 px-2 text-sm font-semibold text-vendorflow-border'>
                Growth
              </th>
            </tr>
          </thead>
          <tbody>
            {products.map((product, index) => (
              <motion.tr
                key={product.id}
                className='border-b border-vendorflow-border/50 hover:bg-vendorflow-border/10 transition-colors'
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <td className='py-4 px-2 text-sm text-white font-medium'>
                  {product.name}
                </td>
                <td className='py-4 px-2 text-sm text-right text-white font-semibold'>
                  {formatCurrency(product.revenue)}
                </td>
                <td className='py-4 px-2 text-sm text-right text-vendorflow-border'>
                  {formatNumber(product.orders)}
                </td>
                <td className='py-4 px-2 text-sm text-right'>
                  <div
                    className={`inline-flex items-center gap-1 ${
                      product.growth > 0
                        ? "text-vendorflow-success"
                        : "text-vendorflow-danger"
                    }`}
                  >
                    {product.growth > 0 ? (
                      <TrendingUp size={16} />
                    ) : (
                      <TrendingDown size={16} />
                    )}
                    {Math.abs(product.growth)}%
                  </div>
                </td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </Card>
  );
};

