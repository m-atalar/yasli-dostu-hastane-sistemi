import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const Appointments = () => {
    const [appointments, setAppointments] = useState([]);
    const [doctorName, setDoctorName] = useState('');
    const [department, setDepartment] = useState('');
    const [date, setDate] = useState('');
    const [time, setTime] = useState('');
    const [message, setMessage] = useState('');
    const navigate = useNavigate();

    const user = JSON.parse(localStorage.getItem('user'));

    useEffect(() => {
        if (!user) {
            navigate('/');
            return;
        }
        fetchAppointments();
    }, []);

    const fetchAppointments = async () => {
        try {
            const response = await fetch(`http://localhost:3000/api/appointments?userId=${user.id}`);
            const data = await response.json();
            setAppointments(data);
        } catch (err) {
            console.error('Error fetching appointments:', err);
        }
    };

    const handleBookAppointment = async () => {
        if (!doctorName || !department || !date || !time) {
            setMessage('Lütfen tüm alanları doldurun.');
            return;
        }

        try {
            const response = await fetch('http://localhost:3000/api/appointments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    userId: user.id,
                    doctorName,
                    department,
                    date,
                    time
                }),
            });
            const data = await response.json();
            if (data.success) {
                setMessage('Randevu başarıyla oluşturuldu!');
                fetchAppointments();
                // Clear form
                setDoctorName('');
                setDepartment('');
                setDate('');
                setTime('');
            } else {
                setMessage('Randevu oluşturulurken hata oluştu.');
            }
        } catch (err) {
            setMessage('Bir hata oluştu.');
        }
    };

    return (
        <div className="p-4 max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-4xl font-bold text-primary">Randevularım</h1>
                <button onClick={() => navigate('/dashboard')} className="p-3 bg-gray-500 text-white rounded text-xl">Geri Dön</button>
            </div>

            {/* New Appointment Form */}
            <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-primary mb-8">
                <h2 className="text-3xl font-bold mb-4 text-primary">Yeni Randevu Al</h2>
                {message && <div className="p-4 mb-4 bg-blue-100 text-blue-800 text-xl rounded">{message}</div>}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                        <label className="block text-xl mb-2 font-semibold">Bölüm:</label>
                        <select
                            className="w-full p-4 text-xl border-2 border-gray-400 rounded"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                        >
                            <option value="">Seçiniz</option>
                            <option value="Dahiliye">Dahiliye</option>
                            <option value="Kardiyoloji">Kardiyoloji</option>
                            <option value="Göz">Göz Hastalıkları</option>
                            <option value="Ortopedi">Ortopedi</option>
                        </select>
                    </div>
                    <div>
                        <label className="block text-xl mb-2 font-semibold">Doktor:</label>
                        <input
                            type="text"
                            className="w-full p-4 text-xl border-2 border-gray-400 rounded"
                            placeholder="Doktor Adı"
                            value={doctorName}
                            onChange={(e) => setDoctorName(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-xl mb-2 font-semibold">Tarih:</label>
                        <input
                            type="date"
                            className="w-full p-4 text-xl border-2 border-gray-400 rounded"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                        />
                    </div>
                    <div>
                        <label className="block text-xl mb-2 font-semibold">Saat:</label>
                        <input
                            type="time"
                            className="w-full p-4 text-xl border-2 border-gray-400 rounded"
                            value={time}
                            onChange={(e) => setTime(e.target.value)}
                        />
                    </div>
                </div>
                <button
                    onClick={handleBookAppointment}
                    className="w-full mt-6 p-5 bg-primary text-white text-2xl font-bold rounded hover:bg-blue-700"
                >
                    RANDEVU OLUŞTUR
                </button>
            </div>

            {/* Appointments List */}
            <div className="bg-white p-6 rounded-lg shadow-lg border-2 border-gray-300">
                <h2 className="text-3xl font-bold mb-4 text-gray-700">Geçmiş Randevular</h2>
                {appointments.length === 0 ? (
                    <p className="text-xl text-gray-500">Henüz randevunuz bulunmamaktadır.</p>
                ) : (
                    <div className="space-y-4">
                        {appointments.map((appt) => (
                            <div key={appt.id} className="p-4 border-2 border-gray-200 rounded hover:bg-gray-50">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="text-2xl font-bold text-primary">{appt.department}</p>
                                        <p className="text-xl text-gray-700">{appt.doctor_name}</p>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xl font-bold">{appt.date}</p>
                                        <p className="text-xl">{appt.time}</p>
                                        <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 rounded-full text-lg">{appt.status}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default Appointments;
