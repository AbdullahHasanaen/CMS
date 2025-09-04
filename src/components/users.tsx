import  { useState } from 'react';
import EditUserModal from './edit';
import AddUserModal from './addUser';

interface User {
    id: number;
    name: string;
    roll: string;
    dateCreated: string;
    dateUpdated: string;
}

const initialUsers: User[] = [
    { id: 1, name: 'John Doe', roll: 'Admin', dateCreated: '2023-10-01', dateUpdated: '2023-10-05' },
    { id: 2, name: 'Jane Smith', roll: 'Editor', dateCreated: '2023-09-15', dateUpdated: '2023-10-03' },
    { id: 3, name: 'Alice Johnson', roll: 'Viewer', dateCreated: '2023-08-20', dateUpdated: '2023-09-25' },
    { id: 4, name: 'Thamer Abaas', roll: 'Viewer', dateCreated: '2023-08-20', dateUpdated: '2023-09-25' },
    { id: 5, name: 'Abdullah Hasanaen', roll: 'Viewer', dateCreated: '2023-08-20', dateUpdated: '2023-09-25' },
    { id: 6, name: 'Zain AL-Abdeen', roll: 'Admin', dateCreated: '2023-08-20', dateUpdated: '2023-09-25' },
];
export default function Users() {  
    const [users, setUsers] = useState(initialUsers);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false); // Renamed for clarity
    const [isAddModalOpen, setIsAddModalOpen] = useState(false); // New state variable
    const [currentUser, setCurrentUser] = useState<User | null>(null);

    const handleDelete = (userId: number) => {
        const updatedUsers = users.filter(user => user.id !== userId);
        setUsers(updatedUsers);
    };

    const handleUpdate = (user: User) => {
        setCurrentUser(user);
        setIsEditModalOpen(true);
    };

    const handleSaveUpdate = (updatedUser: User) => {
        const updatedList = users.map(user =>
            user.id === updatedUser.id ? { ...updatedUser, dateUpdated: new Date().toISOString().split('T')[0] } : user
        );
        setUsers(updatedList);
        setIsEditModalOpen(false);
    };

    const handleCloseEditModal = () => {
        setIsEditModalOpen(false);
        setCurrentUser(null);
    };

    const handleAddUser = (newUser: { name: string; roll: string }) => {
        const newId = users.length > 0 ? Math.max(...users.map(e => e.id)) + 1 : 1;
        const newUserWithDate: User = {
            id: newId,
            ...newUser,
            dateCreated: new Date().toISOString().split('T')[0],
            dateUpdated: new Date().toISOString().split('T')[0],
        };
        setUsers([...users, newUserWithDate]);
        setIsAddModalOpen(false);
    };  
    const handleOpenAddModal = () => {
        setIsAddModalOpen(true);
    };

    const handleCloseAddModal = () => {
        setIsAddModalOpen(false);
    };

    return (
        <>  <div className='flex'>
            <h2 className='absolute top-10 left-80 text-5xl font-bold '>Users dashboard</h2>
        
            <button onClick={handleOpenAddModal} className="text-gray w-50 ml-250 mt-10 mb-4 px-4 py-2 rounded bg-green-500 text-gray hover:bg-green-600">
                Add User
            </button>
            </div>
            <div className="users-container border-2 p-4 m-4 rounded-lg shadow-lg bg-white dark:bg-gray-800  w-[100%]">
                <div className="table w-full">
                    <table className="w-full text-sm text-left rtl:text-right text-gray-500 dark:text-gray-400">
                        <thead>
                            <tr>
                                <th scope="col" className="px-6 py-3">Names</th>
                                <th scope="col" className="px-6 py-3">Roll</th>
                                <th scope="col" className="px-6 py-3">Date Created</th>
                                <th scope="col" className="px-6 py-3">Date Updated</th>
                                <th scope="col" className="px-6 py-3">Delete</th>
                                <th scope="col" className="px-6 py-3">Update</th>
                            </tr>
                        </thead>
                        <tbody>
                            {users.map(user => (
                                <tr key={user.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                                    <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{user.name}</td>
                                    <td className="px-6 py-4">{user.roll}</td>
                                    <td className="px-6 py-4">{user.dateCreated}</td>
                                    <td className="px-6 py-4">{user.dateUpdated}</td>
                                    <td className="px-6 py-4">
                                        <button onClick={() => handleDelete(user.id)} className="bg-red-500 text-gray px-4 py-2 rounded hover:bg-red-600">Delete</button>
                                    </td>
                                    <td className="px-6 py-4">
                                        <button onClick={() => handleUpdate(user)} className="bg-blue-500 text-gray px-4 py-2 rounded hover:bg-blue-600">Update</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                {isEditModalOpen && currentUser && (
                    <EditUserModal
                        user={currentUser}
                        onSave={handleSaveUpdate}
                        onClose={handleCloseEditModal} 
                    />
                )}
                
                {isAddModalOpen && (
                    <AddUserModal
                        onSave={handleAddUser}
                        onClose={handleCloseAddModal}
                    />
                )}
            </div>
        </>
    );
}