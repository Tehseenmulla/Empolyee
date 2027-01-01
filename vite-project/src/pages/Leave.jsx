import React, { useState } from "react";

const Leave = () => {
  const [leaves, setLeaves] = useState([
    {
      id: 1,
      employee: "Rahul Sharma",
      type: "Casual",
      from: "2026-08-10",
      to: "2026-08-12",
      status: "Pending",
    },
    {
      id: 2,
      employee: "Priya Singh",
      type: "Sick",
      from: "2026-08-15",
      to: "2026-08-16",
      status: "Approved",
    },
    {
      id: 3,
      employee: "Amit Kumar",
      type: "Emergency",
      from: "2026-08-18",
      to: "2026-08-18",
      status: "Rejected",
    },
  ]);

  const [search, setSearch] = useState("");

  const approveLeave = (id) => {
    setLeaves(
      leaves.map((leave) =>
        leave.id === id ? { ...leave, status: "Approved" } : leave
      )
    );
  };

  const rejectLeave = (id) => {
    setLeaves(
      leaves.map((leave) =>
        leave.id === id ? { ...leave, status: "Rejected" } : leave
      )
    );
  };

  const deleteLeave = (id) => {
    setLeaves(leaves.filter((leave) => leave.id !== id));
  };

  const filteredLeaves = leaves.filter((leave) =>
    leave.employee.toLowerCase().includes(search.toLowerCase())
  );

  const pending = leaves.filter((l) => l.status === "Pending").length;
  const approved = leaves.filter((l) => l.status === "Approved").length;
  const rejected = leaves.filter((l) => l.status === "Rejected").length;

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Leave Management</h1>

      {/* Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="bg-white shadow rounded-xl p-4">
          <h3 className="text-gray-500">Total</h3>
          <p className="text-3xl font-bold">{leaves.length}</p>
        </div>

        <div className="bg-yellow-100 rounded-xl p-4">
          <h3>Pending</h3>
          <p className="text-3xl font-bold">{pending}</p>
        </div>

        <div className="bg-green-100 rounded-xl p-4">
          <h3>Approved</h3>
          <p className="text-3xl font-bold">{approved}</p>
        </div>

        <div className="bg-red-100 rounded-xl p-4">
          <h3>Rejected</h3>
          <p className="text-3xl font-bold">{rejected}</p>
        </div>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search employee..."
        className="border rounded-lg p-2 w-full md:w-80 mb-6"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="bg-white shadow rounded-xl overflow-hidden">
        <table className="w-full">
          <thead className="bg-indigo-600 text-white">
            <tr>
              <th className="p-3 text-left">Employee</th>
              <th className="p-3">Type</th>
              <th className="p-3">From</th>
              <th className="p-3">To</th>
              <th className="p-3">Status</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredLeaves.map((leave) => (
              <tr key={leave.id} className="border-b text-center">
                <td className="p-3 text-left">{leave.employee}</td>
                <td>{leave.type}</td>
                <td>{leave.from}</td>
                <td>{leave.to}</td>

                <td>
                  <span
                    className={`px-3 py-1 rounded-full text-white text-sm
                    ${
                      leave.status === "Approved"
                        ? "bg-green-500"
                        : leave.status === "Rejected"
                        ? "bg-red-500"
                        : "bg-yellow-500"
                    }`}
                  >
                    {leave.status}
                  </span>
                </td>

                <td className="space-x-2">
                  <button
                    onClick={() => approveLeave(leave.id)}
                    className="bg-green-500 text-white px-3 py-1 rounded"
                  >
                    Approve
                  </button>

                  <button
                    onClick={() => rejectLeave(leave.id)}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Reject
                  </button>

                  <button
                    onClick={() => deleteLeave(leave.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}

            {filteredLeaves.length === 0 && (
              <tr>
                <td colSpan="6" className="py-5 text-gray-500">
                  No Leave Requests Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Leave;