import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as api from './transactionsAPI';


export const loadTransactions = createAsyncThunk('transactions/load', async () => {
const data = await api.fetchTransactions();
return data;
});


export const addTransaction = createAsyncThunk('transactions/add', async (payload) => {
const data = await api.createTransaction(payload);
return data;
});


const transactionsSlice = createSlice({
name: 'transactions',
initialState: { items: [], status: 'idle', error: null },
reducers: {},
extraReducers: (builder) => {
builder
.addCase(loadTransactions.pending, (state) => { state.status = 'loading'; })
.addCase(loadTransactions.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload; })
.addCase(loadTransactions.rejected, (state, action) => { state.status = 'failed'; state.error = action.error.message; })


.addCase(addTransaction.fulfilled, (state, action) => {
// push newly created transaction into items (keep chronological order by date ascending)
state.items.push(action.payload);
// ensure items sorted ascending by date
state.items.sort((a,b)=> new Date(a.date) - new Date(b.date));
});
}
});


export default transactionsSlice.reducer;


// Selectors
export const selectAllTransactions = (state) => state.transactions.items;


// compute running balances: start from 0, iterate ascending by date
export const selectTransactionsWithRunningBalance = (state) => {
const items = [...state.transactions.items];
// ensure ascending by date
items.sort((a,b)=> new Date(a.date) - new Date(b.date));
let balance = 0;
const rows = items.map((t) => {
if (t.type === 'Credit') balance += t.amount;
else balance -= t.amount;
return { ...t, runningBalance: balance };
});
// return reversed for display (latest first)
return rows.slice().reverse();
};