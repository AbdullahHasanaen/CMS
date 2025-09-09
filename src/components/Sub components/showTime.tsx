import { useState } from "react";

type Schedule = {
  screenName: string;
  programName: string;
  day: string;
  startTime: string;
  endTime: string;
  startDate: string;
  endDate: string;
};

export default function ShowTime() {
  const [schedules, setSchedules] = useState<Schedule[]>([]);
  const [form, setForm] = useState<Schedule>({
    screenName: "",
    programName: "",
    day: "",
    startTime: "",
    endTime: "",
    startDate: "",
    endDate: "",
  });

  const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSchedules([...schedules, form]);
    console.log("Schedules:", [...schedules, form]);
    setForm({
      screenName: "",
      programName: "",
      day: "",
      startTime: "",
      endTime: "",
      startDate: "",
      endDate: "",
    });
  };

  return (
    <div className="max-w-3xl mx-auto p-6 bg-white rounded-lg shadow">
      <h2 className="text-2xl font-semibold mb-6 text-gray-700">Add New Program Schedule</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Screen Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Screen Name</label>
          <input
            type="text"
            name="screenName"
            value={form.screenName}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="Enter screen name"
            required
          />
        </div>

        {/* Program Name */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Program Name</label>
          <input
            type="text"
            name="programName"
            value={form.programName}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            placeholder="Enter program name"
            required
          />
        </div>

        {/* Day */}
        <div>
          <label className="block text-sm font-medium text-gray-700">Day</label>
          <select
            name="day"
            value={form.day}
            onChange={handleChange}
            className="w-full border rounded px-3 py-2"
            required
          >
            <option value="">Select a day</option>
            {days.map((day) => (
              <option key={day} value={day}>
                {day}
              </option>
            ))}
          </select>
        </div>

        {/* Time */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">Start Time</label>
            <input
              type="time"
              name="startTime"
              value={form.startTime}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">End Time</label>
            <input
              type="time"
              name="endTime"
              value={form.endTime}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
        </div>

        {/* Dates */}
        <div className="flex gap-4">
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">Start Date</label>
            <input
              type="date"
              name="startDate"
              value={form.startDate}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-medium text-gray-700">End Date</label>
            <input
              type="date"
              name="endDate"
              value={form.endDate}
              onChange={handleChange}
              className="w-full border rounded px-3 py-2"
              required
            />
          </div>
        </div>

        {/* Submit */}
        <button
          type="submit"
          className="w-full py-3 px-6 bg-blue-600 text-white font-semibold 
                     rounded-xl hover:bg-blue-700 transition-colors duration-300 shadow-md"
        >
          Add Schedule
        </button>
      </form>

      {/* List of schedules */}
      {schedules.length > 0 && (
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-4">Scheduled Programs</h3>
          <table className="w-full border-collapse border border-gray-300 text-sm">
            <thead className="bg-gray-100">
              <tr>
                <th className="border p-2">Screen</th>
                <th className="border p-2">Program</th>
                <th className="border p-2">Day</th>
                <th className="border p-2">Time</th>
                <th className="border p-2">Dates</th>
              </tr>
            </thead>
            <tbody>
              {schedules.map((s, i) => (
                <tr key={i} className="text-center">
                  <td className="border p-2">{s.screenName}</td>
                  <td className="border p-2">{s.programName}</td>
                  <td className="border p-2">{s.day}</td>
                  <td className="border p-2">{s.startTime} - {s.endTime}</td>
                  <td className="border p-2">{s.startDate} → {s.endDate}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}