import React, { useState } from 'react';

interface User {
  id: number;
  name: string;
  role: string;
  dateCreated: string;
  dateUpdated: string;
  password: string;
  screen?: string | undefined;
}

interface AddUserModalProps {
  onSave: (user: User) => void;
  onClose: () => void;
}
async function registerUser(user: { username: string; role: string; password: string; screenId?: number }) {
    const token = localStorage.getItem("token");
    try {
    const requestOptions = {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`

      },
      body: JSON.stringify(user),
    };

    console.log("----- HTTP REQUEST -----");
    console.log("URL:", 'https://cms.go.iq/api/Users/register');
    console.log("Method:", requestOptions.method);
    console.log("Headers:", requestOptions.headers);
    console.log("Body:", requestOptions.body);
    console.log("------------------------");

    const response = await fetch('https://cms.go.iq/api/Users/register', requestOptions);

    const responseText = await response.text(); 
    console.log("Raw Response:", responseText);

    if (!response.ok) {
      console.error("Response status:", response.status);
      throw new Error(`HTTP error! status: ${response.status} - ${responseText}`);
    }
    

    try {
      const data = JSON.parse(responseText);
      console.log("✅ Parsed JSON:", data);
      return data;
    } catch {
      console.log("Response is not JSON, returning raw text");
      return responseText;
    }

  } catch (error: any) {
    console.error('Error registering user:', error.message);
    alert('Error registering user');
    throw error;
  }
}


const AddUserModal: React.FC<AddUserModalProps> = ({ onSave, onClose }) => {
  const [name, setName] = useState('');
  const [role, setRoll] = useState('');
  const [password, setPassword] = useState('');
  const [screen, setScreen] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const newUser: any = {
      username: name,
      role,
      password,
    };

    if (screen) {
      newUser.screenId = parseInt(screen);
    }

    try {
      const data = await registerUser(newUser);
      onSave(data);
      onClose();
    } catch (err) {
      console.error(err);
    }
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
            <label className="block text-gray-700 dark:text-gray-300">Role:</label>
            <select
              name="role"
              value={role}
              onChange={(e) => setRoll(e.target.value)}
              className="w-full mt-2 p-2 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-gray-200"
            >
              <option value="" disabled>Select a role</option>
              <option value="admin">admin</option>
              <option value="viewer">viewer</option>
            </select>
          </div>

          {role === 'viewer' && (
            <div className="mb-4">
              <label className="block text-gray-700 dark:text-gray-300">Screen:</label>
              <select
                name="screen"
                value={screen}
                onChange={(e) => setScreen(e.target.value)}
                className="w-full mt-2 p-2 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-gray-200"
                required
              >
                <option value="" disabled>Select a screen</option>
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </div>
          )}

          <div className="mb-4">
            <label className="block text-gray-700 dark:text-gray-300">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-2 p-2 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-gray-200"
              required
            />
          </div>

          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-md bg-gray-300 dark:bg-gray-600"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-md bg-green-500 text-gray"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddUserModal;
