import React from "react";
export default function UserList({ users }) {
    return (
        <div className="user-list-container">
            <h2 className="user-list-title">User Lists</h2>
            <ul className="user-list">
                {users.map((user) => (
                    <li key={user._id} className="user-item">
                        <strong>{user.name}</strong> - {user.email}
                    </li>
                ))}
            </ul>
        </div>
    );
}