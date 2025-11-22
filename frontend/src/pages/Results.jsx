import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Results = () => {
    const [results, setResults] = useState([]);
    const navigate = useNavigate();
    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user) {
            navigate('/');
            return;
        }
        fetchResults();
    }, []);

    const fetchResults = async () => {
        try {
            const response = await fetch('http://localhost:3000/api/results');
            const data = await response.json();
            setResults(data);
        } catch (err) {
            console.error('Error fetching results:', err);
        }
    };

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-4xl font-bold text-green-600">Sonuçlarım</h1>
                <button onClick={() => navigate('/dashboard')} className="p-3 bg-gray-500 text-white rounded text-xl">Geri Dön</button>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-green-600">
                {results.length === 0 ? (
                    <p className="text-xl text-gray-500">Henüz sonucunuz bulunmamaktadır.</p>
                ) : (
                    <div className="space-y-4">
                        {results.map((res) => (
                            <div key={res.id} className="p-6 border-2 border-gray-200 rounded-lg hover:bg-green-50 flex justify-between items-center">
                                <div>
                                    <h3 className="text-2xl font-bold text-green-700">{res.testName}</h3>
                                    <p className="text-xl text-gray-600">{res.date}</p>
                                </div>
                                <div className="text-right">
                                    <span className="inline-block px-4 py-2 bg-green-100 text-green-800 rounded-full text-xl font-bold">
                                        {res.result}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Results;
