'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { register } from '../store/slices/studentSlice';

const initialForm = { name: '', email: '', phoneNumber: '', password: '' };

export default function RegistrationForm() {
    const [form, setForm] = useState(initialForm);
    const dispatch = useDispatch();
    const router = useRouter();
    const { loading, error, success } = useSelector((state) => state.student);

    const handleChange = (e) =>
        setForm({ ...form, [e.target.name]: e.target.value });

    const handleSubmit = async (e) => {
        e.preventDefault();
        const result = await dispatch(
            register({ ...form, phoneNumber: Number(form.phoneNumber) })
        );
        if (register.fulfilled.match(result)) setForm(initialForm);
    };

    return (
        <form onSubmit={handleSubmit}>
            <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
            <input name="email" type="email" placeholder="Email" value={form.email} onChange={handleChange} required />
            <input name="phoneNumber" type="tel" pattern="[0-9]{10}" placeholder="Phone number" value={form.phoneNumber} onChange={handleChange} required />
            <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />

            <button type="submit" disabled={loading}>
                {loading ? 'Registering...' : 'Register'}
            </button>
            <br />
            <br />
            <button type="button" onClick={() => router.back()}>
                Back
            </button>

            {error && <p role="alert">{error}</p>}
            {success && <p>Registration successful</p>}
        </form>
    );
}