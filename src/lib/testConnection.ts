import { supabase } from './supabase';

export const testConnection = async () => {
  const { data, error } = await supabase
    .from('medicines')
    .select('*');

  if (error) {
    console.error('Connection failed:', error.message);
    return;
  }

  console.log('Supabase connected successfully!');
  console.log(data);
};