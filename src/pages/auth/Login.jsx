import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { BsFillExclamationDiamondFill } from "react-icons/bs";
import { ImSpinner2 } from "react-icons/im";

export default function Login() {
    const navigate = useNavigate();

    // State untuk form dan UI
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");
    const [dataForm, setDataForm] = useState({
        email: "emilys",
        password: "emilyspass",
    });

    // Handler untuk perubahan input
    const handleChange = (evt) => {
        const { name, value } = evt.target;
        setDataForm({
            ...dataForm,
            [name]: value,
        });
    };

    // Handler untuk submit form
    const handleSubmit = async (e) => {
        e.preventDefault();

        setLoading(true);
        setError(""); // Reset error setiap kali submit

        axios
            .post("https://dummyjson.com/user/login", {
                username: dataForm.email, // API DummyJSON menggunakan field 'username'
                password: dataForm.password,
            })
            .then((response) => {
                // Simpan token jika perlu (contoh: localStorage.setItem('token', response.data.token))
                navigate("/");
            })
            .catch((err) => {
                // Menangkap pesan error dari server atau koneksi
                if (err.response) {
                    setError(err.response.data.message || "Email atau Password salah");
                } else {
                    setError(err.message || "Terjadi kesalahan jaringan");
                }
            })
            .finally(() => {
                setLoading(false);
            });
    };


    const errorInfo = error ? (
        <div className="bg-red-100 border border-red-200 mb-5 p-4 text-sm font-medium text-red-700 rounded-lg flex items-center">
            <BsFillExclamationDiamondFill className="text-red-600 me-2 text-lg" />
            {error}
        </div>
    ) : null;

    const loadingInfo = loading ? (
        <div className="bg-blue-50 border border-blue-100 mb-5 p-4 text-sm text-blue-700 rounded-lg flex items-center">
            <ImSpinner2 className="me-2 animate-spin" />
            Memproses autentikasi, mohon tunggu...
        </div>
    ) : null;

    return (
        <div className="max-w-md mx-auto">
            <h2 className="text-2xl font-semibold text-gray-700 mb-6 text-center">
                Welcome Back 👋
            </h2>

            {/* Menampilkan pesan error atau loading jika ada */}
            {errorInfo}
            {loadingInfo}

            <form onSubmit={handleSubmit}>
                <div className="mb-5">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Username / Email
                    </label>
                    <input
                        type="text"
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                        placeholder="Masukkan username anda"
                        name="email"
                        value={dataForm.email}
                        onChange={handleChange}
                        required
                    />
                </div>

                <div className="mb-6">
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                        Password
                    </label>
                    <input
                        type="password"
                        className="w-full px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg shadow-sm focus:ring-green-500 focus:border-green-500 outline-none transition-all"
                        placeholder="********"
                        name="password"
                        value={dataForm.password}
                        onChange={handleChange}
                        required
                    />
                </div>

                <button
                    type="submit"
                    disabled={loading}
                    className={`w-full font-semibold py-2 px-4 rounded-lg transition duration-300 ${loading
                            ? "bg-gray-400 cursor-not-allowed"
                            : "bg-green-500 hover:bg-green-600 text-white"
                        }`}
                >
                    {loading ? "Logging in..." : "Login"}
                </button>
            </form>
        </div>
    );
}