import React from 'react';

function History({ expenses }) {
    return (
        <div className="card">
            <h2>📜 History</h2>
            {expenses.length === 0 ? (
                <p style={{ color: '#999', textAlign: 'center', padding: '20px' }}>
                    No expenses yet. Add some!
                </p>
            ) : (
                expenses.map(expense => (
                    <div key={expense.id} className="history-item">
                        <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                            <strong>{expense.paidBy}</strong>
                            <span className="amount positive">₹{expense.amount}</span>
                        </div>
                        <div style={{ marginTop: '5px' }}>{expense.description}</div>
                        <small>{new Date(expense.date).toLocaleString()}</small>
                    </div>
                ))
            )}
        </div>
    );
}

export default History;