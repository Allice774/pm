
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

  if (error) throw error;
  return data as Sale[];
};

// Add a sale
export const addSale = async (sale: Sale) => {
  if (sale.quantity <= 0) {
    throw new Error('Quantity must be greater than zero');
  }

  const { data: medicine, error: fetchError } = await supabase
    .from('medicines')
    .select('quantity')
    .eq('id', sale.medicine_id)
    .single();

  if (fetchError) throw fetchError;

  if (medicine.quantity < sale.quantity) {
    throw new Error('Insufficient stock available');
  }

  const { data, error } = await supabase
    .from('sales')
    .insert([{
      ...sale,
      total_amount: sale.quantity * sale.unit_price
    }])
    .select()
    .single();

  if (error) throw error;

  return data as Sale;
};
