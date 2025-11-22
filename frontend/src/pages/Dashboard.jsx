import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Dashboard = () => {
    const user = JSON.parse(localStorage.getItem('user'));
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('user');
        navigate('/');
    };

    if (!user) {
        navigate('/');
        return null;
    }

    return (
        <div className="p-4 max-w-6xl mx-auto">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-4xl font-bold text-primary">Ana Menü</h1>
                    <p className="text-2xl text-gray-600 mt-2">Hoşgeldiniz, <span className="font-bold text-black">{user.full_name}</span></p>
                </div>
                <button onClick={handleLogout} className="p-4 bg-red-500 text-white text-xl font-bold rounded hover:bg-red-700">
                    ÇIKIŞ YAP
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Link to="/appointments" className="p-10 bg-white border-4 border-primary rounded-xl shadow-lg flex flex-col items-center justify-center hover:bg-blue-50 transition-transform transform hover:scale-105">
                    <div className="text-6xl mb-4">📅</div>
                    <span className="text-4xl font-bold text-primary">Randevu Al</span>
                    <p className="text-xl text-gray-500 mt-2">Yeni randevu oluşturun veya geçmiş randevularınızı görün.</p>
                </Link>
                <Link to="/prescriptions" className="p-10 bg-white border-4 border-accent rounded-xl shadow-lg flex flex-col items-center justify-center hover:bg-pink-50 transition-transform transform hover:scale-105">
                    <div className="text-6xl mb-4">💊</div>
                    <span className="text-4xl font-bold text-accent">Reçetelerim</span>
                    <p className="text-xl text-gray-500 mt-2">Yazılan ilaçlarınızı ve reçetelerinizi inceleyin.</p>
                </Link>
                <Link to="/results" className="p-10 bg-white border-4 border-green-600 rounded-xl shadow-lg flex flex-col items-center justify-center hover:bg-green-50 transition-transform transform hover:scale-105">
                    <div className="text-6xl mb-4">🔬</div>
                    <span className="text-4xl font-bold text-green-600">Sonuçlarım</span>
                    <p className="text-xl text-gray-500 mt-2">Tahlil ve laboratuvar sonuçlarınızı görüntüleyin.</p>
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
