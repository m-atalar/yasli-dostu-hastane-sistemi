import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const [tcNo, setTcNo] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleLogin = async () => {
        try {
            const response = await fetch('http://localhost:3000/api/login', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ tc_no: tcNo, password: password }),
            });
            const data = await response.json();

            if (data.success) {
                // Store user info (simple implementation)
                localStorage.setItem('user', JSON.stringify(data.user));
                navigate('/dashboard');
            } else {
                setError(data.message);
            }
        } catch (err) {
            setError('Bir hata oluştu. Lütfen tekrar deneyin.');
        }
    };

    return (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-secondary">
            <h1 className="text-5xl font-bold mb-10 text-primary">Hastane Giriş</h1>
            <div className="w-full max-w-lg p-10 bg-white rounded-xl shadow-2xl border-4 border-primary">
                {error && <div className="bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 text-xl" role="alert">{error}</div>}

                <label className="block text-3xl mb-3 font-semibold text-text">TC Kimlik No:</label>
                <input
                    type="text"
                    className="w-full p-5 text-2xl border-4 border-gray-400 rounded-lg mb-8 focus:border-primary focus:outline-none"
                    placeholder="11 haneli TC no"
                    value={tcNo}
                    onChange={(e) => setTcNo(e.target.value)}
                />

                <label className="block text-3xl mb-3 font-semibold text-text">Şifre:</label>
                <input
                    type="password"
                    className="w-full p-5 text-2xl border-4 border-gray-400 rounded-lg mb-10 focus:border-primary focus:outline-none"
                    placeholder="Şifreniz"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    onClick={handleLogin}
                    className="w-full p-6 bg-primary text-white text-3xl font-bold rounded-lg hover:bg-blue-700 transition-colors shadow-lg"
                >
                    GİRİŞ YAP
                </button>

                <div className="mt-6 text-center">
                    <p className="text-xl text-gray-600">Örnek TC: 12345678901 / Şifre: 1234</p>
                </div>
            </div>
        </div>
    );
};

export default Login;
