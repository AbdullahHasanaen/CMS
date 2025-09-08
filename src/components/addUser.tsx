import React, { useState } from 'react';

interface User {
  id: number;
  name: string;
  roll: string;
  dateCreated: string;
  dateUpdated: string;
}

interface AddUserModalProps {
    onSave: (user: User) => void;
    onClose: () => void;
}

const AddUserModal: React.FC<AddUserModalProps> = ({ onSave, onClose }) => {
    const [name, setName] = useState('');
    const [roll, setRoll] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onSave({ id: 0, name, roll, dateCreated: '', dateUpdated: '' }); 
    };
    

    return (
        <div className="fixed inset-0 z-50 backdrop-blur-lg bg-black/50 overflow-y-auto h-full w-full flex justify-center items-center">
            <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-96">
                <h2 className="text-xl font-bold mb-4">Add New User</h2>
                <form onSubmit={handleSubmit}>
                    <div className="mb-4">
                        <label className="block text-gray-700 dark:text-gray-300">Name:</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full mt-2 p-2 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-gray-200"
                            required
                        />
                    </div>
                    <div className="mb-4">
                        <label className="block text-gray-700 dark:text-gray-300">Password</label>
                        <input
                            type="password"
                            value={roll}
                            onChange={(e) => setRoll(e.target.value)}
                            className="w-full mt-2 p-2 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-gray-200"
                            required
                        />
                    </div>
                    <div className="flex justify-end space-x-2">
                        <button type="button" onClick={onClose} className="px-4 py-2 rounded-md bg-gray-300 dark:bg-gray-600">Cancel</button>
                        <button type="submit" className="px-4 py-2 rounded-md bg-green-500 text-white">Save</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddUserModal;