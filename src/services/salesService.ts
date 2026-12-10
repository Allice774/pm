
import { supabase } from '../lib/supabase';

export interface Sale {
  id?: string;
  medicine_id: string;
  medicine_name: string;
  quantity: number;
  unit_price: number;
  total_amount: number;
  sold_at?: string;
}

// Get all sales
export const getSales = async () => {
  const { data, error } = await supabase
    .from('sales')
    .select('*')
    .order('sold_at', { ascending: false });

  if (error) {
    console.error('Get sales error:', error);
    throw new Error(error.message);
  }

  return data as Sale[];
};

// Complete a sale and automatically reduce stock
export const addSale = async (sale: Sale) => {
  if (!sale.medicine_id) {
    throw new Error('Please select a medicine');
  }

  if (!Number.isInteger(sale.quantity) || sale.quantity <= 0) {
    throw new Error('Quantity must be greater than zero');
  }

  const { data, error } = await supabase.rpc('complete_sale', {
    p_medicine_id: sale.medicine_id,
    p_quantity: sale.quantity
  });

  if (error) {
    console.error('Complete sale error:', error);
    throw new Error(error.message);
  }

  if (!data) {
    throw new Error('Sale could not be completed');
  }

  return data as Sale;
};
