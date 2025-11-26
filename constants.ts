import { RetailTransaction } from './types';

// Helper to generate random date within last year
const getRandomDate = (start: Date, end: Date) => {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime())).toISOString().split('T')[0];
};

const CATEGORIES = ['Furniture', 'Office Supplies', 'Technology'];
const SUB_CATEGORIES = {
  'Furniture': ['Bookcases', 'Chairs', 'Tables', 'Furnishings'],
  'Office Supplies': ['Labels', 'Art', 'Storage', 'Binders', 'Appliances', 'Paper'],
  'Technology': ['Phones', 'Accessories', 'Copiers', 'Machines']
};
const REGIONS = ['North', 'South', 'East', 'West'];

// Generate 200 mock transactions
export const MOCK_DATA: RetailTransaction[] = Array.from({ length: 200 }).map((_, index) => {
  const category = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const subs = (SUB_CATEGORIES as any)[category];
  const subCategory = subs[Math.floor(Math.random() * subs.length)];
  const sales = Math.floor(Math.random() * 1000) + 50;
  // Profit margin varies by category logic simulation
  const margin = category === 'Technology' ? 0.35 : category === 'Furniture' ? 0.15 : 0.25;
  const profit = parseFloat((sales * margin * (Math.random() * 0.5 + 0.75)).toFixed(2)); // Add some noise

  return {
    id: `TRX-${1000 + index}`,
    date: getRandomDate(new Date('2023-01-01'), new Date('2023-12-31')),
    category,
    subCategory,
    productName: `${category} Product ${index}`,
    sales,
    quantity: Math.floor(Math.random() * 10) + 1,
    discount: parseFloat((Math.random() * 0.2).toFixed(2)),
    profit,
    region: REGIONS[Math.floor(Math.random() * REGIONS.length)]
  };
});

export const SQL_PROMPT_CONTEXT = `
You are an expert SQL Data Analyst. 
The table name is "retail_sales".
Schema:
- order_id (string)
- order_date (date)
- category (string)
- sub_category (string)
- product_name (string)
- sales (float)
- quantity (int)
- discount (float)
- profit (float)
- region (string)

Return only valid SQL queries based on the user request. Do not include markdown formatting or explanations unless asked.
`;
