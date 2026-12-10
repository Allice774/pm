
import { supabase } from '../lib/supabase';

export interface Prescription {
  id?: string;
  patient_name: string;
  doctor_name: string;
  medicine_name: string;
  dosage: string;
  quantity: number;
  prescription_date: string;
  status: 'Pending' | 'Approved' | 'Completed';
  created_at?: string;
}

// Get all prescriptions
export const getPrescriptions = async () => {
  const { data, error } = await supabase
    .from('prescriptions')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data as Prescription[];
};

// Add prescription
export const addPrescription = async (
  prescription: Prescription
) => {
  const { data, error } = await supabase
    .from('prescriptions')
    .insert([prescription])
    .select()
    .single();

  if (error) throw error;
  return data as Prescription;
};

// Update prescription
export const updatePrescription = async (
  id: string,
  updates: Partial<Prescription>
) => {
  const { data, error } = await supabase
    .from('prescriptions')
    .update(updates)
    .eq('id', id)
    .select()
    .single();

  if (error) throw error;
  return data as Prescription;
};

// Delete prescription
export const deletePrescription = async (id: string) => {
  const { error } = await supabase
    .from('prescriptions')
    .delete()
    .eq('id', id);

  if (error) throw error;
};
