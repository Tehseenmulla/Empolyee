import React, { useState, useEffect, useCallback } from "react";
import { Bell, Plus, Trash2 } from "lucide-react";

const AdminAnnouncement = () => {
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);

  const fetchAnnouncements = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch("http://localhost:8000/api/announcements");
      const result = await res.json();
      if (result.success) {
        setAnnouncements(result.data);
      }
    } catch (error) {
      console.error("Announcements fetch failed:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchAnnouncements();
  }, [fetchAnnouncements]);

  const handleAddAnnouncement = async () => {
    if (!title.trim() || !message.trim()) {
      alert("Please fill all fields");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("http://localhost:8000/api/announcements", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, message }),
      });
      const result = await res.json();
      if (result.success) {
        setTitle("");
        setMessage("");
        fetchAnnouncements();
      } else {
        alert(result.message || "Announcement add nahi ho paya");
      }
    } catch (error) {
      alert("Backend se connect nahi ho pa raha");
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await fetch(`http://localhost:8000/api/announcements/${id}`, {
        method: "DELETE",
      });
      const result = await res.json();
      if (result.success) {
        setAnnouncements((prev) => prev.filter((item) => item._id !== id));
      } else {
        alert(result.message || "Delete nahi ho paya");
      }
    } catch (error) {
      alert("Backend se connect nahi ho pa raha");
    }
  };

  return (
    <div className="p-6 animate-fade-in">
      {/* Header */}
      <div className="flex items-center gap-3 mb-8">
        <Bell className="text-blue-600" size={30} />
        <div>
          <h1 className="text-3xl font-bold">Admin Announcements</h1>
          <p className="text-gray-500">Create and manage announcements</p>
        </div>
      </div>

      {/* Form */}
      <div className="bg-white rounded-xl shadow p-6 mb-8">
        <input
          type="text"
          placeholder="Announcement Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />

        <textarea
          rows="4"
          placeholder="Announcement Message"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          className="w-full border rounded-lg p-3 mb-4"
        />

        <button
          onClick={handleAddAnnouncement}
          disabled={submitting}
          className="flex items-center gap-2 bg-blue-600 text-white px-5 py-3 rounded-lg hover:bg-blue-700 disabled:opacity-60"
        >
          <Plus size={18} />
          {submitting ? "Adding..." : "Add Announcement"}
        </button>
      </div>

      {/* Announcement List */}
      <div className="space-y-4">
        {loading ? (
          <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
            Loading...
          </div>
        ) : announcements.length === 0 ? (
          <div className="bg-white rounded-xl shadow p-6 text-center text-gray-500">
            No Announcements
          </div>
        ) : (
          announcements.map((item) => (
            <div
              key={item._id}
              className="bg-white rounded-xl shadow p-5 flex justify-between items-start"
            >
              <div>
                <h2 className="text-xl font-semibold">{item.title}</h2>
                <p className="text-gray-600 mt-2">{item.message}</p>
                <span className="text-sm text-gray-400">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>
              </div>

              <button
                onClick={() => handleDelete(item._id)}
                className="text-red-500 hover:text-red-700"
              >
                <Trash2 size={20} />
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AdminAnnouncement;