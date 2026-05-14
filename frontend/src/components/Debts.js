import React from 'react';

function Debts({ debts }) {
    const totalOwed = debts.reduce((sum, debt) => sum + debt.amount, 0);

    return (
        <div className="card">
            <h2>💸 Who Owes Whom</h2>
            {debts.length === 0 ? (
                <p style={{ color: '#28a745', textAlign: 'center', padding: '20px' }}>
                    ✨ All settled up! No debts.
                </p>
            ) : (
                <>
                    {debts.map((debt, index) => (
                        <div key={index} className="debt-item">
                            <div>
                                <strong style={{ color: '#dc3545' }}>{debt.from}</strong> owes{' '}
                                <strong style={{ color: '#28a745' }}>{debt.to}</strong>
                            </div>
                            <div className="amount negative">₹{debt.amount.toFixed(2)}</div>
                        </div>
                    ))}
                    <div style={{ marginTop: '15px', textAlign: 'right', fontWeight: 'bold' }}>
                        Total to settle: ₹{totalOwed.toFixed(2)}
                    </div>
                </>
            )}
        </div>
    );
}

export default Debts;