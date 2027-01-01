import { useState, useEffect, useCallback } from "react";
import { Search, Megaphone } from "lucide-react";

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

const AnnouncementCard = ({ announcement }) => {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 hover:shadow-md transition-shadow">
      <div className="w-11 h-11 rounded-xl flex items-center justify-center bg-indigo-50 text-indigo-600">
        <Megaphone size={20} />
      </div>

      <h3 className="font-semibold text-slate-900 mt-4">{announcement.title}</h3>
      <p className="text-sm text-slate-500 mt-1 leading-relaxed">{announcement.message}</p>
      <p className="text-xs text-slate-400 mt-4">{formatDate(announcement.createdAt)}</p>
    </div>
  );
};

const Announcements = () => {
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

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

  const filteredAnnouncements = announcements.filter((a) =>
    a.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="animate-fade-in">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Announcements</h1>
        <p className="text-slate-400 mt-1">Updates from the admin team</p>
      </div>

      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
          <input
            placeholder="Search announcements..."
            className="w-full pl-11 pr-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            onChange={(e) => setSearch(e.target.value)}
            value={search}
          />
        </div>
      </div>

      {loading ? (
        <p className="text-slate-400">Loading announcements...</p>
      ) : filteredAnnouncements.length === 0 ? (
        <p className="text-slate-400">No announcements found.</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredAnnouncements.map((a) => (
            <AnnouncementCard key={a._id} announcement={a} />
          ))}
        </div>
      )}
    </div>
  );
};

export default Announcements;
