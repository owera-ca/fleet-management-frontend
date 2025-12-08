import React from 'react';

const messagesData = [
    { id: 1, sender: 'Dispatch', subject: 'Change in route', time: '10:30 AM', preview: 'Please take Highway 401 instead of 407 due to traffic...', read: false },
    { id: 2, sender: 'Accounts', subject: 'Payslip Available', time: 'Yesterday', preview: 'Your payslip for the period Nov 1-15 is now available...', read: true },
    { id: 3, sender: 'Safety', subject: 'Winter Driving Reminder', time: 'Nov 20', preview: 'As winter approaches, please remember to check your...', read: true },
];

const Messages = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Messages</h1>

            <div className="bg-white shadow overflow-hidden sm:rounded-lg">
                <ul className="divide-y divide-gray-200">
                    {messagesData.map((message) => (
                        <li key={message.id} className={message.read ? 'bg-white hover:bg-gray-50' : 'bg-blue-50 hover:bg-blue-100'}>
                            <div className="px-4 py-4 sm:px-6">
                                <div className="flex items-center justify-between">
                                    <p className={`text-sm font-medium truncate ${message.read ? 'text-gray-900' : 'text-blue-600'}`}>
                                        {message.sender}
                                    </p>
                                    <div className="ml-2 flex-shrink-0 flex">
                                        <p className="px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-gray-100 text-gray-800">
                                            {message.subject}
                                        </p>
                                    </div>
                                </div>
                                <div className="mt-2 sm:flex sm:justify-between">
                                    <div className="sm:flex">
                                        <p className="text-sm text-gray-500">
                                            {message.preview}
                                        </p>
                                    </div>
                                    <div className="mt-2 flex items-center text-sm text-gray-500 sm:mt-0">
                                        <p>
                                            {message.time}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    );
};

export default Messages;
