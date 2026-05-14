import React, { useState } from 'react';

function Expenses({ members, onAddExpense }) {
    const [expense, setExpense] = useState({
        paidBy: '',
        amount: '',
        description: ''
    });

    const handleSubmit = (e) => {
        e.preventDefault();
        if (expense.paidBy && expense.amount) {
            onAddExpense({
                ...expense,
                amount: parseFloat(expense.amount)
            });
            setExpense({ paidBy: '', amount: '', description: '' });
        }
    };

    return (
        <div className="card">
            <h2>➕ Add Expense</h2>
            <form onSubmit={handleSubmit}>
                <div style={{ marginBottom: '10px' }}>
                    <select
                        value={expense.paidBy}
                        onChange={(e) => setExpense({ ...expense, paidBy: e.target.value })}
                        style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '2px solid #e0e0e0' }}
                        required
                    >
                        <option value="">Who paid?</option>
                        {members.map(member => (
                            <option key={member} value={member}>{member}</option>
                        ))}
                    </select>
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <input
                        type="number"
                        value={expense.amount}
                        onChange={(e) => setExpense({ ...expense, amount: e.target.value })}
                        placeholder="Amount"
                        style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '2px solid #e0e0e0' }}
                        required
                        min="0.01"
                        step="0.01"
                    />
                </div>

                <div style={{ marginBottom: '10px' }}>
                    <input
                        type="text"
                        value={expense.description}
                        onChange={(e) => setExpense({ ...expense, description: e.target.value })}
                        placeholder="Description"
                        style={{ width: '100%', padding: '10px', borderRadius: '5px', border: '2px solid #e0e0e0' }}
                    />
                </div>

                <button type="submit" style={{ width: '100%', padding: '12px', background: '#28a745' }}>
                    Add Expense
                </button>
            </form>
        </div>
    );
}

export default Expenses;