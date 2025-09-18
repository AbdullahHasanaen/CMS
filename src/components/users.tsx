import { useState, useEffect } from 'react';
import EditUserModal from './editUser';
import AddUserModal from './addUser';

export interface User {
  id: number;
  username: string; // <-- backend expects username
  role: string;
  dateCreated: string;
  dateUpdated: string;
  password: string;
  screen?: string;
}

export default function Users() {
  const [users, setUsers] = useState<User[]>([]);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [currentUser, setCurrentUser] = useState<User | null>(null);

  const token = localStorage.getItem('token'); // token from login

  // -------------------- API HANDLERS --------------------
  const fetchUsers = async () => {
    if (!token) return alert('No token found. Please login.');
    try {
      const res = await fetch('https://cms.go.iq/api/Users', {
        method: 'GET',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      const data = await res.json();
      setUsers(data);
    } catch (err: any) {
      console.error(err.message);
      alert('Error fetching users');
    }
  };

  const addUserAPI = async (user: Omit<User, 'id' | 'dateCreated' | 'dateUpdated'>) => {
    if (!token) return alert('No token found.');
    try {
      const res = await fetch('https://cms.go.iq/api/Users/register', {
        method: 'POST',
        headers: { 
          'Content-Type': 'application/json', 
          'Authorization': `Bearer ${token}` 
        },
        body: JSON.stringify(user)
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return await res.json();
    } catch (err: any) {
      console.error(err.message);
      alert('Error adding user');
      throw err;
    }
  };

  const updateUserAPI = async (user: User) => {
    if (!token) return alert('No token found.');
    try {
      const res = await fetch(`https://cms.go.iq/api/Users/${user.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json', 'Authorization': `Bearer ${token}` },
        body: JSON.stringify(user)
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return await res.json();
    } catch (err: any) {
      console.error(err.message);
      alert('Error updating user');
      throw err;
    }
  };

  const deleteUserAPI = async (id: number) => {
    if (!token) return alert('No token found.');
    try {
      const res = await fetch(`https://cms.go.iq/api/Users/${id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` }
      });
      if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
      return true;
    } catch (err: any) {
      console.error(err.message);
      alert('Error deleting user');
      throw err;
    }
  };

  // -------------------- HOOKS --------------------
  useEffect(() => {
    fetchUsers();
  }, []);

  // -------------------- HANDLERS --------------------
  const handleAddUser = async (newUser: { username: string; role: string; password: string; screen?: string }) => {
    try {
      const addedUser = await addUserAPI(newUser);
      setUsers(prev => [...prev, addedUser]);
      setIsAddModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSaveUpdate = async (updatedUser: User) => {
    try {
      const savedUser = await updateUserAPI(updatedUser);
      setUsers(prev => prev.map(u => u.id === savedUser.id ? savedUser : u));
      setIsEditModalOpen(false);
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id: number) => {
    if (!window.confirm('Are you sure you want to delete this user?')) return;
    try {
      await deleteUserAPI(id);
      setUsers(prev => prev.filter(u => u.id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const handleUpdate = (user: User) => {
    setCurrentUser(user);
    setIsEditModalOpen(true);
  };

  return (
    <>
      <header className="bg-white shadow-md rounded-b-2xl p-0 m-0">
        <div className="px-6 py-4 flex items-center justify-start rounded-b-xl" style={{ backgroundColor: "#253a7d" }}>
          <div className="flex items-center gap-2 bg-white p-5 mr-3 rounded-lg w-[200px] h-[45px]">
            <img src="./assets/icons/user.svg" alt="user" className="rounded-full w-12 h-12 p-2" />
            <h3 className="text-gray-800 font-semibold">Admin</h3>
          </div>
          <nav className="flex items-center justify-between w-full ml-6">
            <h1 className="text-white font-bold ml-4">User Management Dashboard</h1>
            <button onClick={() => setIsAddModalOpen(true)} className="ml-auto px-4 py-2 rounded bg-green-500 text-gray hover:bg-green-600 transition">
              Add User
            </button>
          </nav>
        </div>
      </header>

      <div className="users-container border-2 p-4 m-4 rounded-lg shadow-lg bg-white dark:bg-gray-800 w-[100%]">
        <table className="w-full text-sm text-left text-gray-500 dark:text-gray-400">
          <thead>
            <tr>
              <th className="px-6 py-3">Username</th>
              <th className="px-6 py-3">Role</th>
              <th className="px-6 py-3">Date Created</th>
              <th className="px-6 py-3">Date Updated</th>
              <th className="px-6 py-3">Delete</th>
              <th className="px-6 py-3">Update</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="bg-white border-b dark:bg-gray-800 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-600">
                <td className="px-6 py-4 font-medium text-gray-900 whitespace-nowrap dark:text-white">{user.username}</td>
                <td className="px-6 py-4">{user.role}</td>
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

        {isEditModalOpen && currentUser && <EditUserModal user={currentUser} onSave={handleSaveUpdate} onClose={() => setIsEditModalOpen(false)} />}
        {isAddModalOpen && <AddUserModal onSave={handleAddUser} onClose={() => setIsAddModalOpen(false)} />}
      </div>
    </>
  );
}
