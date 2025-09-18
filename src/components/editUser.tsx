import React, { useState, useEffect } from 'react';
import type { User } from './users';

interface EditUserModalProps {
  user: User;
  onSave: (updatedUser: User) => void;
  onClose: () => void;
}

const EditUserModal: React.FC<EditUserModalProps> = ({ user, onSave, onClose }) => {
  const [name, setName] = useState(user.username);
  const [roll, setRoll] = useState(user.role);
  const [password, setPassword] = useState(user.password);
  const [screen, setScreen] = useState(user.screen);

  useEffect(() => {
    // تحديث القيم إذا تغيّر المستخدم
    setName(user.username);
    setRoll(user.role);
    setPassword(user.password);
    setScreen(user.screen);
  }, [user]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const updatedUser: User = {
      ...user,
      username: name,
      role: roll,
      password,
      screen,
      dateUpdated: new Date().toISOString(), // تحديث تاريخ التعديل
    };
    onSave(updatedUser);
  };

  return (
    <div className="fixed inset-0 z-50 backdrop-blur-lg bg-black/50 overflow-y-auto h-full w-full flex justify-center items-center">
      <div className="bg-white dark:bg-gray-800 p-8 rounded-lg shadow-xl w-96">
        <h2 className="text-xl font-bold mb-4">Edit User</h2>
        <form onSubmit={handleSubmit}>
          {/* Name */}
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

          {/* Roll */}
          <div className="mb-4">
            <label className="block text-gray-700 dark:text-gray-300">Roll:</label>
            <select
              name="roll"
              value={roll}
              onChange={(e) => setRoll(e.target.value)}
              className="w-full mt-2 p-2 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-gray-200"
            >
              <option value="" disabled>Select a roll</option>
              <option value="admin">Admin</option>
              <option value="viewer">Viewer</option>
            </select>
          </div>

          {/* Screen (only if viewer) */}
          {roll === 'viewer' && (
            <div className="mb-4">
              <label className="block text-gray-700 dark:text-gray-300">Screen:</label>
              <select
                name="screen"
                value={screen}
                onChange={(e) => setScreen(e.target.value)}
                className="w-full mt-2 p-2 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-gray-200"
              >
                <option value="" disabled>Select a screen</option>
                <option value="1">1</option>
                <option value="2">2</option>
              </select>
            </div>
          )}

          {/* Password */}
          <div className="mb-4">
            <label className="block text-gray-700 dark:text-gray-300">Password:</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full mt-2 p-2 border rounded-lg bg-gray-100 dark:bg-gray-700 dark:text-gray-200"
              required
            />
          </div>

          {/* Buttons */}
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
              className="px-4 py-2 rounded-md bg-blue-500 text-gray"
            >
              Save Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditUserModal;


