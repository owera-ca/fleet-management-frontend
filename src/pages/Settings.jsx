import React from 'react';
import { Button } from '../components/ui/Button';
import { useAuth } from '../context/AuthContext';
import { Input } from '../components/ui/Input';

const Settings = () => {
    const { user, logout } = useAuth();

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Profile Information</h3>
                    <p className="mt-1 max-w-2xl text-sm text-gray-500">Personal details and application preferences.</p>
                </div>
                <div className="border-t border-gray-200 px-4 py-5 sm:p-0">
                    <dl className="sm:divide-y sm:divide-gray-200">
                        <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Full name</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">{user?.name || 'Emilia Lynch'}</dd>
                        </div>
                        <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Email address</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">lynch.emilia@example.net</dd>
                        </div>
                        <div className="py-4 sm:py-5 sm:grid sm:grid-cols-3 sm:gap-4 sm:px-6">
                            <dt className="text-sm font-medium text-gray-500">Language</dt>
                            <dd className="mt-1 text-sm text-gray-900 sm:mt-0 sm:col-span-2">English</dd>
                        </div>
                    </dl>
                </div>
            </div>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <div className="px-4 py-5 sm:px-6">
                    <h3 className="text-lg leading-6 font-medium text-gray-900">Notifications</h3>
                </div>
                <div className="border-t border-gray-200 px-4 py-5 sm:p-6">
                    <fieldset>
                        <div className="space-y-4">
                            <div className="flex items-start">
                                <div className="flex items-center h-5">
                                    <input type="checkbox" className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded" defaultChecked />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label className="font-medium text-gray-700">Trip Updates</label>
                                    <p className="text-gray-500">Get notified when a new trip is assigned or updated.</p>
                                </div>
                            </div>
                            <div className="flex items-start">
                                <div className="flex items-center h-5">
                                    <input type="checkbox" className="focus:ring-blue-500 h-4 w-4 text-blue-600 border-gray-300 rounded" defaultChecked />
                                </div>
                                <div className="ml-3 text-sm">
                                    <label className="font-medium text-gray-700">Message Alerts</label>
                                    <p className="text-gray-500">Receive alerts for new messages from Dispatch.</p>
                                </div>
                            </div>
                        </div>
                    </fieldset>
                </div>
                <div className="px-4 py-3 bg-gray-50 text-right sm:px-6">
                    <Button>Save Preferences</Button>
                </div>
            </div>

            <div className="flex justify-end">
                <Button variant="danger" onClick={logout} className="w-full sm:w-auto">
                    Sign Out
                </Button>
            </div>
        </div>
    );
};

export default Settings;
