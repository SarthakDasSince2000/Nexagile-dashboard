import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Initialize the "database" with default real users if it's empty
        let usersDB = JSON.parse(localStorage.getItem('nexagile_users_db'));
        if (!usersDB || usersDB.length === 0) {
            usersDB = [
                { name: 'Admin User', email: 'admin@admin.com', password: 'password123', role: 'admin' },
                { name: 'Customer User', email: 'user@user.com', password: 'password123', role: 'user' }
            ];
            localStorage.setItem('nexagile_users_db', JSON.stringify(usersDB));
        }

        // For demo purposes: Force login screen on fresh tab/start
        if (!sessionStorage.getItem('demo_session_started')) {
            localStorage.removeItem('nexagile_user');
            sessionStorage.setItem('demo_session_started', 'true');
        }

        // Check local storage for existing session
        const storedUser = localStorage.getItem('nexagile_user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = async (email, password) => {
        // Simulating a real asynchronous backend API request
        await new Promise(resolve => setTimeout(resolve, 800));

        // In a real system, this would be: 
        // const response = await fetch('/api/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });

        const users = JSON.parse(localStorage.getItem('nexagile_users_db') || '[]');
        const foundUser = users.find(u => u.email === email && u.password === password);

        if (foundUser) {
            const sessionUser = { name: foundUser.name, email: foundUser.email, role: foundUser.role };
            setUser(sessionUser);
            localStorage.setItem('nexagile_user', JSON.stringify(sessionUser));
            return { success: true };
        }

        return { success: false, message: 'Invalid email or password' };
    };

    const register = async (name, email, password, role) => {
        // Simulating a real asynchronous backend API request
        await new Promise(resolve => setTimeout(resolve, 800));

        const users = JSON.parse(localStorage.getItem('nexagile_users_db') || '[]');
        if (users.find(u => u.email === email)) {
            return { success: false, message: 'Email already exists' };
        }

        const newUser = { name, email, password, role };
        users.push(newUser);
        localStorage.setItem('nexagile_users_db', JSON.stringify(users));

        const sessionUser = { name: newUser.name, email: newUser.email, role: newUser.role };
        setUser(sessionUser);
        localStorage.setItem('nexagile_user', JSON.stringify(sessionUser));
        return { success: true };
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('nexagile_user');
    };

    const updateUser = (updates) => {
        const updatedUser = { ...user, ...updates };
        setUser(updatedUser);
        localStorage.setItem('nexagile_user', JSON.stringify(updatedUser));

        // Optionally update in DB if exists
        const users = JSON.parse(localStorage.getItem('nexagile_users_db') || '[]');
        const userIndex = users.findIndex(u => u.email === updatedUser.email);
        if (userIndex !== -1) {
            users[userIndex] = { ...users[userIndex], ...updates };
            localStorage.setItem('nexagile_users_db', JSON.stringify(users));
        }
        return { success: true };
    };

    return (
        <AuthContext.Provider value={{ user, login, register, logout, updateUser, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
