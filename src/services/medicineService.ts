
import { supabase } from '../lib/supabase';

export interface Medicine {
  id?: string;
  name: string;
  category: string;
  manufacturer: string;
  batch_number: string;
  quantity: number;
  price: number;
  expiry_date: string;
  created_at?: string;
}

// Get all medicines
export const getMedicines = async () => {
  const { data, error } = await supabase
    .from('medicines')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Medicine[];
};

// Add a medicine
export const addMedicine = async (medicine: Medicine) => {
  const { data, error } = await supabase
    .from('medicines')
    .insert([medicine])
    .select()
    .single();

  if (error) {
    console.error('Add medicine error:', error);
    throw new Error(error.message);
  }

  return data as Medicine;
};

// Update a medicine
export const updateMedicine = async (
  id: string,
  updates: Partial<Medicine>
) => {
  const { data, error } = await supabase
    .from('medicines')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Medicine;
};

// Delete a medicine
export const deleteMedicine = async (id: string) => {
  const { error } = await supabase
    .from('medicines')
    .delete()
    .eq('id', id);

  if (error) throw error;
};
