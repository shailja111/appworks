const API_URL =  'http://localhost:5000/api';


export const fetchTransactions = async () => {
const res = await fetch(`${API_URL}/transactions`);
if (!res.ok) throw new Error('Failed to fetch');
return res.json();
};


export const createTransaction = async (payload) => {
const res = await fetch(`${API_URL}/transactions`, {
method: 'POST',
headers: { 'Content-Type': 'application/json' },
body: JSON.stringify(payload)
});
if (!res.ok) throw new Error('Failed to create');
return res.json();
};