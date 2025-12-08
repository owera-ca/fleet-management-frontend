import React from 'react';

// We didn't create a Card component in the plan's execution, so i'll use standard divs.
const videosData = [
    { id: 1, title: 'How to use the Logbook', duration: '5:30', thumbnail: 'https://placehold.co/600x400?text=Logbook+Tutorial' },
    { id: 2, title: 'Pre-Trip Inspection Guide', duration: '12:15', thumbnail: 'https://placehold.co/600x400?text=Inspection+Guide' },
    { id: 3, title: 'Damage Reporting Procedures', duration: '8:45', thumbnail: 'https://placehold.co/600x400?text=Damage+Reporting' },
    { id: 4, title: 'Emergency Protocols', duration: '15:20', thumbnail: 'https://placehold.co/600x400?text=Emergency+Protocols' },
];

const Videos = () => {
    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Training Videos</h1>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {videosData.map((video) => (
                    <div key={video.id} className="bg-white overflow-hidden shadow rounded-lg hover:shadow-md transition-shadow cursor-pointer">
                        <div className="relative pb-[56.25%]">
                            <img
                                src={video.thumbnail}
                                alt={video.title}
                                className="absolute h-full w-full object-cover"
                            />
                            <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white px-2 py-1 text-xs rounded">
                                {video.duration}
                            </div>
                        </div>
                        <div className="p-4">
                            <h3 className="text-lg font-medium text-gray-900">{video.title}</h3>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Videos;
