import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Prescriptions = () => {
    const [prescriptions, setPrescriptions] = useState([]);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user) {
            navigate('/');
            return;
        }
        fetchPrescriptions();
    }, []);

    const fetchPrescriptions = async () => {
        try {
            const response = await fetch(`http://localhost:3000/api/prescriptions?userId=${user.id}`);
            const data = await response.json();
            setPrescriptions(data);
        } catch (err) {
            console.error('Error fetching prescriptions:', err);
        }
    };

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-4xl font-bold text-accent">Reçetelerim</h1>
                <button onClick={() => navigate('/dashboard')} className="p-3 bg-gray-500 text-white rounded text-xl">Geri Dön</button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-accent">
                {prescriptions.length === 0 ? (
                    <p className="text-xl text-gray-500">Henüz reçeteniz bulunmamaktadır.</p>
                ) : (
                    <div className="space-y-6">
                        {prescriptions.map((presc) => (
                            <div key={presc.id} className="p-6 border-2 border-gray-200 rounded-lg hover:bg-pink-50">
                                <div className="flex flex-col md:flex-row justify-between mb-4">
                                    <h3 className="text-2xl font-bold text-accent">{presc.doctor_name}</h3>
                                    <span className="text-xl font-semibold text-gray-600">{presc.date}</span>
                                </div>
                                <div className="bg-gray-100 p-4 rounded">
                                    <p className="text-xl font-bold mb-2">İlaçlar:</p>
                                    <p className="text-xl">{presc.medications}</p>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Prescriptions;
