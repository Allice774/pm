
import { supabase } from '../lib/supabase'

export interface StockTransaction {
  id?: string
  medicine_id: string
  transaction_type: 'IN' | 'OUT'
  quantity: number
  notes?: string
  created_at?: string
}

const handleError = (error: any, operation: string) => {
  if (error) {
    console.error(`${operation} error:`, error)
    throw new Error(`${operation}: ${error.message || 'Unknown database error'}`)
  }
}

// Get stock transaction history
export const getStockTransactions = async () => {
  const { data, error } = await supabase
    .from('stock_transactions')
    .select('*')
    .order('created_at', { ascending: false })

  handleError(error, 'Fetching stock transactions')

  return data as StockTransaction[]
}

// Add or remove stock
export const updateStock = async (
  medicineId: string,
  quantity: number,
  type: 'IN' | 'OUT',
  notes = ''
) => {
  if (!Number.isInteger(quantity) || quantity <= 0) {
    throw new Error('Enter a valid quantity')
  }

  // Fetch current medicine quantity
  const { data: medicine, error: fetchError } = await supabase
    .from('medicines')
    .select('id, quantity')
    .eq('id', medicineId)
    .single()

  handleError(fetchError, 'Fetching medicine')

  if (!medicine) {
    throw new Error('Medicine not found')
  }

  const newQuantity =
    type === 'IN'
      ? medicine.quantity + quantity
      : medicine.quantity - quantity

  if (newQuantity < 0) {
    throw new Error('Insufficient stock')
  }

  // Update medicine and verify the updated row
  const { data: updatedMedicine, error: updateError } = await supabase
    .from('medicines')
    .update({ quantity: newQuantity })
    .eq('id', medicineId)
    .select('id, quantity')
    .single()

  handleError(updateError, 'Updating medicine quantity')

  if (!updatedMedicine) {
    throw new Error('Medicine quantity was not updated')
  }

  // Insert transaction history
  const { data: transaction, error: transactionError } = await supabase
    .from('stock_transactions')
    .insert({
      medicine_id: medicineId,
      transaction_type: type,
      quantity,
      notes
    })
    .select()
    .single()

  handleError(transactionError, 'Inserting stock transaction')

  return transaction as StockTransaction
}
