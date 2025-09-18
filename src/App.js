import React, { useState, useMemo } from "react";
import {
  Home,
  CreditCard,
  QrCode,
  BarChart3,
  Settings,
  Moon,
  Sun,
  MoreVertical,
  X,
  Search,
  Briefcase,
  GraduationCap,
  MapPin,
  Wrench,
} from "lucide-react";

const CARDS = [
  { id: 1, name: "Abdullah Khan", role: "Senior Solution Architect", company: "Lakson Business Solutions", location: "Islamabad", skills: "Cloud, Backend", qrStyle: 1, bio: "Experienced backend & cloud engineer." },
  { id: 2, name: "Sana Khan", role: "Product Designer", company: "Creta Media", location: "Lahore", skills: "UX, Figma", qrStyle: 2, bio: "UX-focused product designer." },
  { id: 3, name: "Yusuf Alvi", role: "Product Manager", company: "Stanslyer", location: "Karachi", skills: "Growth, Agile", qrStyle: 3, bio: "Product & growth lead." },
  { id: 4, name: "Meher Ali", role: "Fullstack Engineer", company: "Raabtaa Labs", location: "Islamabad", skills: "JS, PHP", qrStyle: 4, bio: "JavaScript & PHP enthusiast." },
  { id: 5, name: "Farhan Qureshi", role: "Data Scientist", company: "DataOps", location: "Karachi", skills: "ML, Python", qrStyle: 2, bio: "ML & analytics." },
  { id: 6, name: "Ayesha Noor", role: "UI Engineer", company: "PixelWave", location: "Lahore", skills: "React, CSS", qrStyle: 1, bio: "Frontend specialist." },
];

const FILTERS = [
  { id: "job", label: "Job", icon: <Briefcase size={14} /> },
  { id: "skills", label: "Skills", icon: <Wrench size={14} /> },
  { id: "education", label: "Education", icon: <GraduationCap size={14} /> },
  { id: "location", label: "Location", icon: <MapPin size={14} /> },
];

function QR({ variant = 1, size = 92 }) {
  return (
    <div
      style={{ width: size, height: size }}
      className="rounded-lg bg-gray-200 dark:bg-gray-700"
    ></div>
  );
}

function SearchInput({ q, setQ, chips, setChips }) {
  const [showFilters, setShowFilters] = useState(false);

  const addChip = (filter) => {
    if (!chips.find((c) => c.id === filter.id)) {
      setChips([...chips, filter]);
    }
    setShowFilters(false);
  };

  const removeChip = (id) => {
    setChips(chips.filter((c) => c.id !== id));
  };

  return (
    <div className="relative mb-6">
      <div
        className="flex items-center flex-wrap gap-2 w-full p-3 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 shadow-sm cursor-text"
        onClick={() => setShowFilters(true)}
      >
        <Search size={18} className="text-gray-400" />
        
        {chips.map((chip) => (
          <div
            key={chip.id}
            className="flex items-center gap-1 px-2 py-1 rounded-full bg-emerald-50 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 text-sm"
          >
            {chip.icon}
            {chip.label}
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeChip(chip.id);
              }}
              className="ml-1 hover:text-emerald-900 dark:hover:text-emerald-100"
            >
              <X size={14} />
            </button>
          </div>
        ))}

        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search name, job, skills..."
          className="flex-1 min-w-[120px] outline-none text-sm bg-transparent"
        />
      </div>

      {/* Dropdown filters */}
      {showFilters && (
        <div className="absolute mt-2 w-full bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg shadow-md z-10 p-2">
          {FILTERS.filter((f) => !chips.find((c) => c.id === f.id)).map(
            (filter) => (
              <button
                key={filter.id}
                onClick={() => addChip(filter)}
                className="w-full flex items-center gap-2 px-3 py-2 rounded-md hover:bg-gray-50 dark:hover:bg-gray-700 text-sm text-gray-700 dark:text-gray-300"
              >
                {filter.icon}
                {filter.label}
              </button>
            )
          )}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [cards] = useState(CARDS);
  const [searchText, setSearchText] = useState("");
  const [chips, setChips] = useState([]);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [darkMode, setDarkMode] = useState(false);

  const filtered = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    return cards.filter((c) => {
      let matches = true;
      
      // If chips are selected, search only in those fields
      if (chips.length > 0) {
        chips.forEach(chip => {
          if (chip.id === "job") matches &&= c.role.toLowerCase().includes(q);
          if (chip.id === "skills") matches &&= c.skills.toLowerCase().includes(q);
          if (chip.id === "location") matches &&= c.location.toLowerCase().includes(q);
          // For education, we don't have a field in the data, so we'll skip it
        });
      } else {
        // If no chips selected, search in all fields
        matches = [c.name, c.role, c.company, c.location, c.skills, c.bio].some(
          (s) => s.toLowerCase().includes(q)
        );
      }
      
      return matches;
    });
  }, [cards, searchText, chips]);

  return (
    <div className={`${darkMode ? "dark" : ""}`}>
      <div className="min-h-screen flex bg-gray-50 dark:bg-gray-900 text-slate-900 dark:text-gray-100">
        {/* Sidebar */}
        {sidebarOpen && (
          <aside className="fixed top-0 left-0 h-screen w-72 bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 shadow-sm flex flex-col z-40">
            <div className="px-6 py-5 flex items-center justify-between border-b border-gray-100 dark:border-gray-700">
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-lg">
                  R
                </div>
                <div>
                  <div className="text-lg font-semibold">Raabtaa</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Digital Business Cards
                  </div>
                </div>
              </div>
              <button
                onClick={() => setSidebarOpen(false)}
                className="p-2 rounded hover:bg-gray-100 dark:hover:bg-gray-700"
              >
                <X size={18} />
              </button>
            </div>

            <nav className="flex-1 px-4 py-6 space-y-1">
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg bg-emerald-50 dark:bg-emerald-900 text-emerald-700 dark:text-emerald-300 font-medium">
                <Home size={18} /> Home
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <CreditCard size={18} /> My Cards
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <QrCode size={18} /> QR Designs
              </a>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <BarChart3 size={18} /> Analytics
              </a>
              <div
                className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 cursor-pointer"
                onClick={() => setDarkMode(!darkMode)}
              >
                {darkMode ? <Sun size={16} /> : <Moon size={16} />}
                {darkMode ? "Light Mode" : "Dark Mode"}
              </div>
              <a className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700">
                <Settings size={18} /> Settings
              </a>
            </nav>
          </aside>
        )}

        {!sidebarOpen && (
          <button
            onClick={() => setSidebarOpen(true)}
            className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-white dark:bg-gray-800 shadow"
          >
            <MoreVertical size={20} />
          </button>
        )}

        {/* Main */}
        <main
          className={`flex-1 p-8 transition-all ${
            sidebarOpen ? "ml-72" : "ml-0"
          }`}
        >
          <div className="max-w-6xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h1 className="text-2xl font-semibold">Explore profiles</h1>
                <div className="text-sm text-gray-500 dark:text-gray-400">
                  Search people, jobs, education — quick and simple.
                </div>
              </div>
              <div className="flex items-center gap-4">
                <button className="px-4 py-2 rounded-lg border border-gray-200 dark:border-gray-700 text-sm bg-white dark:bg-gray-800">
                  Generate QR Code
                </button>
                <div className="w-10 h-10 rounded-full bg-gray-200 dark:bg-gray-600" />
              </div>
            </div>

            {/* Search Input */}
            <SearchInput 
              q={searchText} 
              setQ={setSearchText} 
              chips={chips} 
              setChips={setChips} 
            />

            {/* Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filtered.map((card) => (
                <article
                  key={card.id}
                  className="bg-white dark:bg-gray-800 rounded-2xl p-5 shadow-sm hover:shadow-md flex flex-col justify-between transition"
                >
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-12 h-12 rounded-full bg-gray-100 dark:bg-gray-700" />
                        <div>
                          <div className="font-medium text-lg">{card.name}</div>
                          <div className="text-sm text-gray-500 dark:text-gray-400">
                            {card.role}
                          </div>
                        </div>
                      </div>
                      <div className="text-xs text-gray-400">{card.location}</div>
                    </div>

                    <div className="flex items-center gap-4">
                      <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-2 flex items-center justify-center">
                        <QR variant={card.qrStyle} size={88} />
                      </div>
                      <div className="flex-1">
                        <div className="text-sm text-gray-600 dark:text-gray-300 mb-2">
                          {card.company}
                        </div>
                        <p className="text-sm text-gray-500 dark:text-gray-400">
                          {card.bio}
                        </p>
                        <p className="text-xs text-emerald-600 dark:text-emerald-400 mt-1">
                          {card.skills}
                        </p>
                      </div>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}