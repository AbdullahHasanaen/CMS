import {  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, PieChart, Pie, Cell} from "recharts";

export default function Reports() {
  const screens = [{ name: "Screen A" }, { name: "Screen B" }];
  const programs = [{ name: "News" }, { name: "Ads" }, { name: "Links" }];
  const links = [{ title: "Google" }, { title: "YouTube" }];
  const media = [{ type: "Image" }, { type: "Video" }];
  const showTimes = [
    { screenName: "Screen A", program: "News", day: "Monday", time: "08:00-10:00" },
    { screenName: "Screen B", program: "Ads", day: "Tuesday", time: "14:00-15:00" },
  ];

  const programData = [
    { name: "News", value: 5 },
    { name: "Ads", value: 3 },
    { name: "Links", value: 2 },
  ];

  const screenData = [
    { name: "Screen A", programs: 4 },
    { name: "Screen B", programs: 6 },
  ];

  const COLORS = ["#3B82F6", "#F97316", "#10B981"];

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">📊 Reports Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">Programs Distribution</h2>
          <ResponsiveContainer width="100%" height={250}>
            <PieChart>
              <Pie
                data={programData}
                dataKey="value"
                cx="50%"
                cy="50%"
                outerRadius={80}
                label
              >
                {programData.map((_, index) => (
                  <Cell key={index} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>


        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-xl font-semibold mb-4">Programs per Screen</h2>
          <ResponsiveContainer width="100%" height={250}>
            <BarChart data={screenData}>
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Bar dataKey="programs" fill="#3B82F6" />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

 
      <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">

        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Screens</h2>
          <ul className="list-disc pl-6">
            {screens.map((s, i) => (
              <li key={i}>{s.name}</li>
            ))}
          </ul>
        </div>


        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Programs</h2>
          <ul className="list-disc pl-6">
            {programs.map((p, i) => (
              <li key={i}>{p.name}</li>
            ))}
          </ul>
        </div>


        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Links</h2>
          <ul className="list-disc pl-6">
            {links.map((l, i) => (
              <li key={i}>{l.title}</li>
            ))}
          </ul>
        </div>


        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">Media</h2>
          <ul className="list-disc pl-6">
            {media.map((m, i) => (
              <li key={i}>{m.type}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-8 bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-lg font-semibold mb-4">Show Time Schedule</h2>
        <table className="w-full border-collapse border border-gray-300 text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th className="border p-2">Screen</th>
              <th className="border p-2">Program</th>
              <th className="border p-2">Day</th>
              <th className="border p-2">Time</th>
            </tr>
          </thead>
          <tbody>
            {showTimes.map((s, i) => (
              <tr key={i} className="text-center">
                <td className="border p-2">{s.screenName}</td>
                <td className="border p-2">{s.program}</td>
                <td className="border p-2">{s.day}</td>
                <td className="border p-2">{s.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
