import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export default function AuthForm() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const { login } = useAuth();
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await fetch("https://ixoiuxqmqmwxbwqershz.supabase.co/auth/v1/token?grant_type=password", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "apikey": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml4b2l1eHFtcW13eGJ3cWVyc2h6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTM5MDE5MDQsImV4cCI6MjA2OTQ3NzkwNH0.2c8CHbNsKbjBcx7FSERaUAWayF3hBQqu_1kaKWM40MU"
                },
                body: JSON.stringify({
                    email,
                    password
                })
            });

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error_description || "Login failed");
            }

            const jwt = data.access_token;
            login(jwt);
            navigate('/');
        } catch (error) {
            alert("Login error: " + error.message);
        }
    };

    return (
        <div>
            <h2>Log In</h2>
            <input
                type="email"
                placeholder="Email"
                value={email}
                onChange={e => setEmail(e.target.value)}
            /><br />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={e => setPassword(e.target.value)}
            /><br />
            <button onClick={handleLogin}>Log In</button>
        </div>
    );
}
