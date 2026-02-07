import { useState } from 'react';

export default function Community() {
    const clubs = [
        { id: 1, name: "Sci-Fi Lovers", members: 120, currentBook: "Dune", discussion: "Is Paul Atreides a hero or a villain?" },
        { id: 2, name: "Classic Readers", members: 85, currentBook: "Pride and Prejudice", discussion: "Favorite Darcy moment?" },
        { id: 3, name: "Mystery & Thriller", members: 200, currentBook: "The Silent Patient", discussion: "Did you guess the ending?" },
    ];

    const [activeClub, setActiveClub] = useState(null);

    return (
        <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl font-bold mb-8 text-primary">Virtual Book Clubs</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Club List */}
                <div className="space-y-6">
                    {clubs.map(club => (
                        <div
                            key={club.id}
                            onClick={() => setActiveClub(club)}
                            className={`bg-white p-6 rounded-lg shadow-md cursor-pointer transition border-l-4 ${activeClub?.id === club.id ? 'border-primary ring-2 ring-primary ring-opacity-50' : 'border-transparent hover:shadow-lg'}`}
                        >
                            <h3 className="text-xl font-bold text-gray-800">{club.name}</h3>
                            <p className="text-sm text-gray-500 mt-1">{club.members} Members</p>
                            <p className="text-sm mt-3"><span className="font-semibold">Reading:</span> {club.currentBook}</p>
                        </div>
                    ))}
                </div>

                {/* Discussion Area */}
                <div className="bg-white p-6 rounded-lg shadow-md h-96 flex flex-col">
                    {activeClub ? (
                        <>
                            <div className="border-b pb-4 mb-4">
                                <h3 className="text-2xl font-bold">{activeClub.name}</h3>
                                <p className="text-gray-500">Discussion Protocol: Active</p>
                            </div>
                            <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                                <div className="bg-gray-100 p-3 rounded-lg mr-8">
                                    <p className="text-xs font-bold text-gray-600 mb-1">Moderator</p>
                                    <p className="text-sm">{activeClub.discussion}</p>
                                </div>
                                <div className="bg-indigo-50 p-3 rounded-lg ml-8 border border-indigo-100">
                                    <p className="text-xs font-bold text-primary mb-1">You</p>
                                    <p className="text-sm text-gray-500 italic">Join the discussion...</p>
                                </div>
                            </div>
                            <div className="mt-4 pt-4 border-t">
                                <input
                                    type="text"
                                    placeholder="Type a message..."
                                    className="w-full px-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
                                />
                            </div>
                        </>
                    ) : (
                        <div className="flex flex-col items-center justify-center h-full text-gray-400">
                            <span className="text-4xl mb-2">💬</span>
                            <p>Select a club to join the discussion</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
