import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout = () => {
    return (
        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
            <div className="max-w-md w-full bg-white rounded-lg shadow-xl overflow-hidden">
                <div className="bg-brand-primary p-6 text-center">
                    <h1 className="text-2xl font-bold text-white">Truck Driver App</h1>
                    <p className="text-blue-200 text-sm">Fleet Management System</p>
                </div>
                <div className="p-6">
                    <Outlet />
                </div>
            </div>
        </div>
    );
};

export default AuthLayout;
