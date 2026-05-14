import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Members from './components/Members';
import Expenses from './components/Expenses';
import Debts from './components/Debts';
import History from './components/History';

const API = axios.create({ baseURL: 'http://localhost:5000' });

function App() {
    const [members, setMembers] = useState([]);
    const [expenses, setExpenses] = useState([]);
    const [debts, setDebts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchAllData();
    }, []);

    const fetchAllData = async () => {
        try {
            const [membersRes, expensesRes, debtsRes] = await Promise.all([
                API.get('/members'),
                API.get('/expenses'),
                API.get('/debts')
            ]);
            setMembers(membersRes.data);
            setExpenses(expensesRes.data);
            setDebts(debtsRes.data);
        } catch (error) {
            console.error('Error fetching data:', error);
        } finally {
            setLoading(false);
        }
    };

    const addMember = async (name) => {
        try {
            await API.post('/members', { name });
            fetchAllData();
        } catch (error) {
            alert(error.response?.data?.error || 'Error adding member');
        }
    };

    const addExpense = async (expense) => {
        if (members.length === 0) {
            alert('Add members first!');
            return;
        }
        try {
            await API.post('/expenses', expense);
            fetchAllData();
        } catch (error) {
            alert('Error adding expense');
        }
    };

    if (loading) return <div className="container"><h1>Loading...</h1></div>;

    return (
        <div className="container">
            <h1>💰 Expense Sharer</h1>

            <div className="grid">
                <Members members={members} onAddMember={addMember} />
                <Expenses members={members} onAddExpense={addExpense} />
            </div>

            <div className="grid">
                <Debts debts={debts} />
                <History expenses={expenses} />
            </div>
        </div>
    );
}

export default App;