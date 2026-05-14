import React, { useState } from 'react';

function Members({ members, onAddMember }) {
    const [newMember, setNewMember] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();
        if (newMember.trim()) {
            onAddMember(newMember.trim());
            setNewMember('');
        }
    };

    return (
        <div className="card">
            <h2>👥 Members</h2>
            <form onSubmit={handleSubmit}>
                <div className="input-group">
                    <input
                        type="text"
                        value={newMember}
                        onChange={(e) => setNewMember(e.target.value)}
                        placeholder="Enter member name"
                    />
                    <button type="submit">Add</button>
                </div>
            </form>
            <ul className="list">
                {members.map(member => (
                    <li key={member}>{member}</li>
                ))}
                {members.length === 0 && (
                    <li style={{ color: '#999' }}>No members yet. Add some!</li>
                )}
            </ul>
        </div>
    );
}

export default Members;