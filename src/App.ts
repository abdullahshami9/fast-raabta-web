import React, { useState, useEffect, useCallback } from 'react';

// Types
interface Profile {
  id: number;
  name: string;
  title: string;
  company: string;
  profileViews: number;
  qrScans: number;
  status: 'online' | 'offline' | 'busy';
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType;
}

// Theme Context
const ThemeContext = React.createContext({
  isDarkMode: false,
  toggleDarkMode: () => {},
});

// Custom Hooks
const useWindowSize = () => {
  const [windowSize, setWindowSize] = useState({
    width: typeof window !== 'undefined' ? window.innerWidth : 0,
    height: typeof window !== 'undefined' ? window.innerHeight : 0,
  });

  useEffect(() => {
    const handleResize = () => {
      setWindowSize({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return windowSize;
};

const useDebounce = (value: string, delay: number) => {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
};

// Icon Components (same as before)
const Search = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="11" cy="11" r="8"/><path d="21 21l-4.35-4.35"/></svg>);
const QrCode = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="3" y="3" width="5" height="5"/><rect x="16" y="3" width="5" height="5"/><rect x="3" y="16" width="5" height="5"/><path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/><path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M3 12h.01"/><path d="M12 3h.01"/><path d="M12 16v.01"/><path d="M16 12h1"/><path d="M21 12v.01"/><path d="M12 21v-1"/></svg>);
const Home = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9,22 9,12 15,12 15,22"/></svg>);
const CreditCard = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="1" y="4" width="22" height="16" rx="2" ry="2"/><line x1="1" y1="10" x2="23" y2="10"/></svg>);
const BarChart3 = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M3 3v18h18"/><path d="M18 17V9"/><path d="M13 17V5"/><path d="M8 17v-3"/></svg>);
const Bell = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.73 21a2 2 0 0 1-3.46 0"/></svg>);
const Menu = () => (<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="18" x2="16" y2="18"/></svg>);
const X = () => (<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>);
const Sun = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="5"/><line x1="12" y1="1" x2="12" y2="3"/><line x1="12" y1="21" x2="12" y2="23"/><line x1="4.22" y1="4.22" x2="5.64" y2="5.64"/><line x1="18.36" y1="18.36" x2="19.78" y2="19.78"/><line x1="1" y1="12" x2="3" y2="12"/><line x1="21" y1="12" x2="23" y2="12"/><line x1="4.22" y1="19.78" x2="5.64" y2="18.36"/><line x1="18.36" y1="5.64" x2="19.78" y2="4.22"/></svg>);
const Moon = () => (<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>);
const Download = () => (<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7,10 12,15 17,10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>);

// Mock data
const mockProfiles: Profile[] = [
  {
    id: 1,
    name: 'Abdullah Rahman',
    title: 'Software Engineer',
    company: 'Tech Solutions Inc.',
    profileViews: 1245,
    qrScans: 167,
    status: 'online'
  },
  {
    id: 2,
    name: 'Sana Khan',
    title: 'Product Designer',
    company: 'Creative Agency',
    profileViews: 2389,
    qrScans: 342,
    status: 'offline'
  },
  {
    id: 3,
    name: 'Yusuf Alvi',
    title: 'Marketing Director',
    company: 'Growth Labs',
    profileViews: 1567,
    qrScans: 203,
    status: 'online'
  },
  {
    id: 4,
    name: 'Fatima Ali',
    title: 'Data Scientist',
    company: 'AI Innovations',
    profileViews: 967,
    qrScans: 89,
    status: 'busy'
  }
];

const menuItems: MenuItem[] = [
  { id: 'home', label: 'Dashboard', icon: Home },
  { id: 'search', label: 'Search', icon: Search },
  { id: 'cards', label: 'My Cards', icon: CreditCard },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 }
];

// Components
const QRCodeDisplay: React.FC<{ size?: number; animated?: boolean }> = ({ 
  size = 120, 
  animated = false 
}) => {
  const [isLoaded, setIsLoaded] = useState(false);
  
  useEffect(() => {
    if (animated) {
      const timer = setTimeout(() => setIsLoaded(true), 300);
      return () => clearTimeout(timer);
    } else {
      setIsLoaded(true);
    }
  }, [animated]);

  return (
    <div className={`qr-code ${isLoaded ? 'loaded' : ''}`}>
      <div className="qr-shine"></div>
      <div className="qr-pattern">
        {[...Array(64)].map((_, i) => (
          <div
            key={i}
            className="qr-cell"
            style={{ 
              animationDelay: `${0.6 + (i * 0.01)}s`,
              backgroundColor: Math.random() > 0.4 ? '#1e293b' : 'transparent'
            }}
          />
        ))}
      </div>
    </div>
  );
};

const ProfileCard: React.FC<{ 
  profile: Profile; 
  onViewProfile: (profile: Profile) => void;
  index: number;
}> = ({ profile, onViewProfile, index }) => {
  const { isDarkMode } = React.useContext(ThemeContext);
  const [isHovered, setIsHovered] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), index * 150);
    return () => clearTimeout(timer);
  }, [index]);

  const statusColors = {
    online: '#10b981',
    offline: '#6b7280',
    busy: '#f59e0b'
  };

  return (
    <div 
      className={`profile-card ${isLoaded ? 'loaded' : ''} ${isHovered ? 'hovered' : ''} ${isDarkMode ? 'dark' : 'light'}`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewProfile(profile)}
    >
      <div className="card-highlight"></div>
      
      <div className="profile-header">
        <div className="avatar-container">
          <div className="avatar">
            {profile.name.charAt(0)}
          </div>
          <div 
            className="status-indicator"
            style={{ backgroundColor: statusColors[profile.status] }}
          />
        </div>
        <div className="profile-info">
          <h3>{profile.name}</h3>
          <p className="title">{profile.title}</p>
          <p className="company">{profile.company}</p>
        </div>
      </div>
      
      <div className="qr-container">
        <QRCodeDisplay size={140} animated={isLoaded} />
      </div>
      
      <div className="stats-grid">
        <div className="stat-item">
          <div className="stat-value">{profile.profileViews.toLocaleString()}</div>
          <div className="stat-label">Profile Views</div>
        </div>
        <div className="stat-item">
          <div className="stat-value">{profile.qrScans.toLocaleString()}</div>
          <div className="stat-label">QR Scans</div>
        </div>
      </div>
      
      <button className="view-profile-btn">
        View Profile
      </button>
    </div>
  );
};

const Sidebar: React.FC<{ 
  isMobileOpen: boolean; 
  setIsMobileOpen: (open: boolean) => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}> = ({ isMobileOpen, setIsMobileOpen, activeTab, setActiveTab }) => {
  const { isDarkMode } = React.useContext(ThemeContext);
  const windowSize = useWindowSize();
  const isDesktop = windowSize.width >= 1024;

  return (
    <div className={`sidebar ${isMobileOpen || isDesktop ? 'open' : 'closed'} ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="sidebar-header">
        <div className="logo-container">
          <div className="logo">
            <span>R</span>
          </div>
          <div className="logo-text">
            <span className="brand-name">Raabta</span>
            <span className="brand-tagline">Professional Network</span>
          </div>
        </div>
        {!isDesktop && (
          <button 
            className="close-sidebar"
            onClick={() => setIsMobileOpen(false)}
          >
            <X />
          </button>
        )}
      </div>
      
      <nav className="sidebar-nav">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          
          return (
            <button
              key={item.id}
              className={`nav-item ${isActive ? 'active' : ''}`}
              onClick={() => {
                setActiveTab(item.id);
                setIsMobileOpen(false);
              }}
            >
              <div className="nav-icon">
                <Icon />
              </div>
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>
      
      <div className="user-profile">
        <div className="user-card">
          <div className="user-avatar">
            S
          </div>
          <div className="user-info">
            <div className="user-name">Sana Khan</div>
            <div className="user-title">Product Designer</div>
          </div>
        </div>
      </div>
    </div>
  );
};

const TopNavigation: React.FC<{
  activeTab: string;
  setIsMobileOpen: (open: boolean) => void;
  setShowQRGenerator: (show: boolean) => void;
}> = ({ activeTab, setIsMobileOpen, setShowQRGenerator }) => {
  const { isDarkMode, toggleDarkMode } = React.useContext(ThemeContext);
  const windowSize = useWindowSize();
  const isDesktop = windowSize.width >= 1024;

  const tabTitles = {
    search: 'Search Professionals',
    home: 'Dashboard',
    cards: 'My Digital Cards',
    analytics: 'Analytics Overview'
  };

  const tabDescriptions = {
    search: 'Discover and connect with professionals',
    home: 'Welcome back to your professional network',
    cards: 'Manage your digital business cards',
    analytics: 'Track your networking performance'
  };

  return (
    <nav className="top-nav">
      <div className="nav-left">
        {!isDesktop && (
          <button 
            className="mobile-menu-btn"
            onClick={() => setIsMobileOpen(true)}
          >
            <Menu />
          </button>
        )}
        <div className="nav-title">
          <h1>{tabTitles[activeTab]}</h1>
          <p>{tabDescriptions[activeTab]}</p>
        </div>
      </div>
      
      <div className="nav-right">
        <button 
          className="theme-toggle"
          onClick={toggleDarkMode}
        >
          {isDarkMode ? <Sun /> : <Moon />}
        </button>
        
        <button 
          className="qr-generator-btn"
          onClick={() => setShowQRGenerator(true)}
        >
          <QrCode />
          <span>My QR Code</span>
        </button>
        
        <button className="notifications-btn">
          <Bell />
          <div className="notification-dot"></div>
        </button>
        
        <div className="user-avatar-nav">
          U
        </div>
      </div>
    </nav>
  );
};

const SearchView: React.FC<{
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  filteredProfiles: Profile[];
  onViewProfile: (profile: Profile) => void;
}> = ({ searchQuery, setSearchQuery, filteredProfiles, onViewProfile }) => {
  const { isDarkMode } = React.useContext(ThemeContext);

  return (
    <div className="search-view">
      <div className="search-header">
        <h2>Find Your Next Connection</h2>
        <p>Search by name, profession, or company to discover professionals</p>
        
        <div className="search-input-container">
          <div className="search-icon">
            <Search />
          </div>
          <input
            type="text"
            placeholder="Search professionals..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
        </div>
      </div>
      
      <div className="results-header">
        <p>{filteredProfiles.length} {filteredProfiles.length === 1 ? 'professional' : 'professionals'} found</p>
      </div>
      
      <div className="profiles-grid">
        {filteredProfiles.map((profile, index) => (
          <ProfileCard 
            key={profile.id} 
            profile={profile} 
            onViewProfile={onViewProfile}
            index={index}
          />
        ))}
      </div>
      
      {filteredProfiles.length === 0 && (
        <div className="no-results">
          <div className="no-results-icon">🔍</div>
          <h3>No professionals found</h3>
          <p>Try adjusting your search terms or browse all professionals</p>
        </div>
      )}
    </div>
  );
};

const DashboardView: React.FC<{ 
  activeTab: string;
  setActiveTab: (tab: string) => void;
  setShowQRGenerator: (show: boolean) => void;
}> = ({ activeTab, setActiveTab, setShowQRGenerator }) => {
  const { isDarkMode } = React.useContext(ThemeContext);

  const tabIcons = {
    home: '🏠',
    cards: '💳',
    analytics: '📊'
  };

  const tabHeadings = {
    home: 'Welcome to Your Network',
    cards: 'Digital Business Cards',
    analytics: 'Analytics Dashboard'
  };

  const tabDescriptions = {
    home: 'Connect, share, and grow your professional network with ease',
    cards: 'Create and manage your digital business cards for seamless networking',
    analytics: 'Track your networking performance and optimize your connections'
  };

  const features = [
    {
      icon: '🔗',
      title: 'Smart Connections',
      description: 'Connect with professionals in your industry and expand your network effortlessly.'
    },
    {
      icon: '📱',
      title: 'QR Code Sharing',
      description: 'Share your profile instantly with customizable QR codes for seamless networking.'
    },
    {
      icon: '📈',
      title: 'Analytics Insights',
      description: 'Track your networking performance with detailed analytics and insights.'
    }
  ];

  return (
    <div className="dashboard-view">
      <div className="hero-section">
        <div className="hero-bg-animation"></div>
        <div className="hero-content">
          <div className="hero-icon">{tabIcons[activeTab]}</div>
          <h2>{tabHeadings[activeTab]}</h2>
          <p>{tabDescriptions[activeTab]}</p>
          
          {activeTab === 'home' && (
            <div className="hero-actions">
              <button 
                className="primary-btn"
                onClick={() => setShowQRGenerator(true)}
              >
                View My QR Code
              </button>
              <button 
                className="secondary-btn"
                onClick={() => setActiveTab('search')}
              >
                Explore Network
              </button>
            </div>
          )}
        </div>
      </div>
      
      <div className="features-grid">
        {features.map((feature, index) => (
          <div key={index} className="feature-card">
            <div className="feature-icon">{feature.icon}</div>
            <h3>{feature.title}</h3>
            <p>{feature.description}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

const ProfileDetailView: React.FC<{
  profile: Profile;
  onBack: () => void;
}> = ({ profile, onBack }) => {
  const { isDarkMode } = React.useContext(ThemeContext);

  return (
    <div className="profile-detail-view">
      <button className="back-button" onClick={onBack}>
        ← Back to Search
      </button>
      
      <div className="profile-detail-content">
        <div className="profile-main">
          <div className="profile-avatar-section">
            <div className="detail-avatar">
              {profile.name.charAt(0)}
            </div>
            <QRCodeDisplay size={220} animated={true} />
          </div>
          
          <div className="profile-info-section">
            <h1>{profile.name}</h1>
            <p className="detail-title">{profile.title}</p>
            <p className="detail-company">{profile.company}</p>
            
            <div className="detail-stats">
              <div className="detail-stat">
                <div className="detail-stat-value">{profile.profileViews.toLocaleString()}</div>
                <div className="detail-stat-label">Profile Views</div>
              </div>
              <div className="detail-stat">
                <div className="detail-stat-value">{profile.qrScans.toLocaleString()}</div>
                <div className="detail-stat-label">QR Scans</div>
              </div>
            </div>
            
            <div className="detail-actions">
              <button className="primary-btn">Connect</button>
              <button className="secondary-btn">Save Contact</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const QRGeneratorModal: React.FC<{
  isOpen: boolean;
  onClose: () => void;
}> = ({ isOpen, onClose }) => {
  const { isDarkMode } = React.useContext(ThemeContext);

  if (!isOpen) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h3>Your QR Code</h3>
          <button className="close-modal" onClick={onClose}>
            <X />
          </button>
        </div>
        
        <p>Share this QR code for instant profile access</p>
        
        <div className="qr-display-container">
          <QRCodeDisplay size={240} animated={true} />
        </div>
        
        <div className="profile-url">
          <p>Profile URL</p>
          <code>https://raabta.app/profile/sana-khan</code>
        </div>
        
        <div className="modal-actions">
          <button className="secondary-btn" onClick={onClose}>
            Close
          </button>
          <button className="primary-btn">
            <Download />
            Download
          </button>
        </div>
      </div>
    </div>
  );
};

const LoadingScreen: React.FC = () => {
  return (
    <div className="loading-screen">
      <div className="loading-logo">
        <span>R</span>
      </div>
      <div className="loading-text">
        <h2>Raabta</h2>
        <p>Connecting Professionals</p>
      </div>
    </div>
  );
};

// Main App Component
const RaabtaApp: React.FC = () => {
  const [activeTab, setActiveTab] = useState('search');
  const [searchQuery, setSearchQuery] = useState('');
  const [profiles] = useState(mockProfiles);
  const [filteredProfiles, setFilteredProfiles] = useState(mockProfiles);
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [showQRGenerator, setShowQRGenerator] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  const debouncedSearchQuery = useDebounce(searchQuery, 300);
  const windowSize = useWindowSize();
  const isDesktop = windowSize.width >= 1024;

  // Filter profiles with debounced search
  useEffect(() => {
    const filtered = profiles.filter(profile => 
      profile.name.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      profile.title.toLowerCase().includes(debouncedSearchQuery.toLowerCase()) ||
      profile.company.toLowerCase().includes(debouncedSearchQuery.toLowerCase())
    );
    setFilteredProfiles(filtered);
  }, [debouncedSearchQuery, profiles]);

  // Loading animation
  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const toggleDarkMode = useCallback(() => {
    setIsDarkMode(prev => !prev);
  }, []);

  const themeContextValue = {
    isDarkMode,
    toggleDarkMode
  };

  if (isLoading) {
    return <LoadingScreen />;
  }

  if (selectedProfile) {
    return (
      <ThemeContext.Provider value={themeContextValue}>
        <ProfileDetailView 
          profile={selectedProfile} 
          onBack={() => setSelectedProfile(null)} 
        />
      </ThemeContext.Provider>
    );
  }

  return (
    <ThemeContext.Provider value={themeContextValue}>
      <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
        {/* Mobile backdrop */}
        {isMobileOpen && !isDesktop && (
          <div 
            className="mobile-backdrop"
            onClick={() => setIsMobileOpen(false)}
          />
        )}
        
        <Sidebar 
          isMobileOpen={isMobileOpen}
          setIsMobileOpen={setIsMobileOpen}
          activeTab={activeTab}
          setActiveTab={setActiveTab}
        />
        
        <div className="main-content">
          <TopNavigation 
            activeTab={activeTab}
            setIsMobileOpen={setIsMobileOpen}
            setShowQRGenerator={setShowQRGenerator}
          />
          
          <div className="content-area">
            {activeTab === 'search' ? (
              <SearchView 
                searchQuery={searchQuery}
                setSearchQuery={setSearchQuery}
                filteredProfiles={filteredProfiles}
                onViewProfile={setSelectedProfile}
              />
            ) : (
              <DashboardView 
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                setShowQRGenerator={setShowQRGenerator}
              />
            )}
          </div>
        </div>
        
        <QRGeneratorModal 
          isOpen={showQRGenerator}
          onClose={() => setShowQRGenerator(false)}
        />
      </div>
    </ThemeContext.Provider>
  );
};

// CSS Styles (should be in a separate file)
const styles = `
/* Base styles and CSS variables */
:root {
  --color-bg-light: #f8fafc;
  --color-bg-dark: #0f172a;
  --color-card-light: #ffffff;
  --color-card-dark: #1e293b;
  --color-text-light: #1e293b;
  --color-text-dark: #f8fafc;
  --color-border-light: #e2e8f0;
  --color-border-dark: #334155;
  --color-primary: #64748b;
  --color-primary-light: #94a3b8;
  --color-primary-dark: #475569;
  --color-accent: #6366f1;
  --color-success: #10b981;
  --color-warning: #f59e0b;
  --color-muted-light: #64748b;
  --color-muted-dark: #94a3b8;
  --shadow-sm: 0 1px 2px 0 rgba(0, 0, 0, 0.05);
  --shadow-md: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  --shadow-lg: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
  --shadow-xl: 0 20px 25px -5px rgba(0, 0, 0, 0.1);
  --shadow-2xl: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  --radius-sm: 0.375rem;
  --radius-md: 0.5rem;
  --radius-lg: 0.75rem;
  --radius-xl: 1rem;
  --radius-2xl: 1.5rem;
  --transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

/* Dark mode variables */
.app.dark {
  --color-bg: var(--color-bg-dark);
  --color-card: var(--color-card-dark);
  --color-text: var(--color-text-dark);
  --color-border: var(--color-border-dark);
  --color-muted: var(--color-muted-dark);
}

.app.light {
  --color-bg: var(--color-bg-light);
  --color-card: var(--color-card-light);
  --color-text: var(--color-text-light);
  --color-border: var(--color-border-light);
  --color-muted: var(--color-muted-light);
}

/* Base app styles */
.app {
  min-height: 100vh;
  background-color: var(--color-bg);
  color: var(--color-text);
  transition: var(--transition);
  display: flex;
}

/* Loading screen */
.loading-screen {
  min-height: 100vh;
  background-color: var(--color-bg-dark);
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: column;
}

.loading-logo {
  width: 80px;
  height: 80px;
  background: linear-gradient(135deg, #64748b, #94a3b8);
  border-radius: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 24px;
  animation: bounce 1s infinite;
}

.loading-logo span {
  color: white;
  font-weight: bold;
  font-size: 32px;
}

.loading-text h2 {
  font-size: 24px;
  font-weight: bold;
  color: #f8fafc;
  margin-bottom: 12px;
}

.loading-text p {
  font-size: 16px;
  color: #94a3b8;
}

/* Sidebar */
.sidebar {
  position: fixed;
  left: 0;
  top: 0;
  height: 100vh;
  width: 280px;
  background-color: var(--color-card);
  border-right: 1px solid var(--color-border);
  box-shadow: var(--shadow-2xl);
  transition: transform 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 50;
  display: flex;
  flex-direction: column;
}

.sidebar.closed {
  transform: translateX(-100%);
}

.sidebar.open {
  transform: translateX(0);
}

.sidebar-header {
  padding: 32px 28px;
  border-bottom: 1px solid var(--color-border);
}

.logo-container {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 40px;
}

.logo {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #64748b, #94a3b8);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 25px rgba(100, 116, 139, 0.3);
  animation: glow 2s ease-in-out infinite alternate;
}

.logo span {
  color: white;
  font-weight: bold;
  font-size: 20px;
}

.logo-text {
  display: flex;
  flex-direction: column;
}

.brand-name {
  font-size: 28px;
  font-weight: 800;
  background: linear-gradient(135deg, #f8fafc, #cbd5e1);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.brand-tagline {
  font-size: 12px;
  color: var(--color-muted);
  font-weight: 500;
  margin-top: 2px;
}

.close-sidebar {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: var(--color-card);
  border: none;
  color: var(--color-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.sidebar-nav {
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.nav-item {
  width: 100%;
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 20px;
  border-radius: 16px;
  text-align: left;
  background-color: transparent;
  color: var(--color-muted);
  border: none;
  cursor: pointer;
  font-weight: 600;
  font-size: 15px;
  transition: var(--transition);
}

.nav-item:hover {
  background-color: var(--color-card);
  transform: translateX(2px);
}

.nav-item.active {
  background-color: var(--color-primary);
  color: #ffffff;
  transform: translateX(4px);
  box-shadow: 0 8px 25px rgba(100, 116, 139, 0.3);
  animation: pulse 2s infinite;
}

.nav-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 24px;
  height: 24px;
}

.user-profile {
  margin-top: auto;
  padding: 28px;
  border-top: 1px solid var(--color-border);
  background-color: var(--color-card);
}

.user-card {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  background-color: var(--color-card);
  border: 1px solid var(--color-border);
  cursor: pointer;
  transition: var(--transition);
}

.user-avatar {
  width: 48px;
  height: 48px;
  background: linear-gradient(135deg, #64748b, #94a3b8);
  border-radius: 14px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 18px;
}

.user-info {
  flex: 1;
}

.user-name {
  font-weight: 700;
  font-size: 16px;
  color: var(--color-text);
  margin-bottom: 2px;
}

.user-title {
  font-size: 13px;
  color: var(--color-muted);
  font-weight: 500;
}

/* Main content */
.main-content {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.top-nav {
  border-bottom: 1px solid var(--color-border);
  padding: 20px 32px;
  background-color: var(--color-card);
  backdrop-filter: blur(8px);
  position: sticky;
  top: 0;
  z-index: 10;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.nav-left {
  display: flex;
  align-items: center;
  gap: 20px;
}

.mobile-menu-btn {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: var(--color-card);
  border: none;
  color: var(--color-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.nav-title h1 {
  font-size: 28px;
  font-weight: 800;
  margin: 0 0 4px 0;
}

.nav-title p {
  font-size: 14px;
  color: var(--color-muted);
  margin: 0;
  font-weight: 500;
}

.nav-right {
  display: flex;
  align-items: center;
  gap: 12px;
}

.theme-toggle {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: var(--color-card);
  color: var(--color-muted);
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.qr-generator-btn {
  background: linear-gradient(135deg, #64748b, #475569);
  color: white;
  padding: 12px 20px;
  border-radius: 12px;
  display: flex;
  align-items: center;
  gap: 10px;
  font-weight: 600;
  font-size: 14px;
  border: none;
  cursor: pointer;
  transition: var(--transition);
}

.qr-generator-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(100, 116, 139, 0.4);
}

.notifications-btn {
  width: 44px;
  height: 44px;
  border-radius: 12px;
  background-color: var(--color-card);
  border: none;
  color: var(--color-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
  position: relative;
}

.notification-dot {
  position: absolute;
  top: 8px;
  right: 8px;
  width: 8px;
  height: 8px;
  background-color: #ef4444;
  border-radius: 50%;
  animation: ping 1s cubic-bezier(0, 0, 0.2, 1) infinite;
}

.user-avatar-nav {
  width: 44px;
  height: 44px;
  background: linear-gradient(135deg, #64748b, #94a3b8);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 16px;
  cursor: pointer;
  transition: var(--transition);
  border: 2px solid var(--color-border);
}

.content-area {
  flex: 1;
  padding: 32px;
  overflow: auto;
}

/* Search view */
.search-view {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.search-header {
  background-color: var(--color-card);
  border-radius: 24px;
  padding: 32px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
}

.search-header h2 {
  font-size: 24px;
  font-weight: 800;
  margin: 0 0 8px 0;
}

.search-header p {
  font-size: 16px;
  color: var(--color-muted);
  margin: 0 0 24px 0;
  font-weight: 500;
}

.search-input-container {
  position: relative;
  max-width: 500px;
}

.search-input {
  width: 100%;
  padding-left: 56px;
  padding-right: 20px;
  padding-top: 18px;
  padding-bottom: 18px;
  border: 2px solid var(--color-border);
  border-radius: 16px;
  background-color: var(--color-card);
  color: var(--color-text);
  font-size: 16px;
  font-weight: 500;
  outline: none;
  transition: var(--transition);
}

.search-input:focus {
  border-color: var(--color-primary);
  box-shadow: 0 0 0 3px rgba(100, 116, 139, 0.1);
}

.search-icon {
  position: absolute;
  left: 20px;
  top: 50%;
  transform: translateY(-50%);
  color: var(--color-muted);
}

.results-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 8px;
}

.results-header p {
  font-size: 16px;
  color: var(--color-muted);
  margin: 0;
  font-weight: 600;
}

.profiles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 28px;
}

/* Profile card */
.profile-card {
  background-color: var(--color-card);
  color: var(--color-text);
  border-radius: 20px;
  padding: 28px;
  box-shadow: var(--shadow-md);
  border: 1px solid var(--color-border);
  transition: var(--transition);
  cursor: pointer;
  position: relative;
  overflow: hidden;
  opacity: 0;
  transform: translateY(20px) scale(0.95);
}

.profile-card.loaded {
  opacity: 1;
  transform: translateY(0) scale(1);
}

.profile-card.hovered {
  transform: translateY(-8px) scale(1.02);
  box-shadow: var(--shadow-2xl);
}

.card-highlight {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  height: 4px;
  background: linear-gradient(90deg, #64748b, #94a3b8, #cbd5e1);
  transform: scaleX(0);
  transform-origin: left;
  transition: transform 0.3s ease-in-out;
}

.profile-card.hovered .card-highlight {
  transform: scaleX(1);
}

.profile-header {
  display: flex;
  align-items: center;
  margin-bottom: 20px;
  gap: 16px;
}

.avatar-container {
  position: relative;
}

.avatar {
  width: 56px;
  height: 56px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 20px;
  transition: var(--transition);
}

.profile-card.hovered .avatar {
  transform: rotate(5deg);
}

.status-indicator {
  position: absolute;
  bottom: -2px;
  right: -2px;
  width: 16px;
  height: 16px;
  border-radius: 50%;
  border: 2px solid var(--color-card);
  animation: pulse 2s infinite;
}

.profile-info {
  flex: 1;
}

.profile-info h3 {
  font-weight: 700;
  font-size: 18px;
  margin: 0 0 4px 0;
}

.profile-info .title {
  font-size: 14px;
  color: var(--color-muted);
  margin: 0 0 2px 0;
  font-weight: 500;
}

.profile-info .company {
  font-size: 12px;
  color: var(--color-muted);
  margin: 0;
  font-weight: 400;
}

.qr-container {
  display: flex;
  justify-content: center;
  margin-bottom: 20px;
}

.stats-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 12px;
  margin-bottom: 20px;
}

.stat-item {
  padding: 12px;
  border-radius: 12px;
  text-align: center;
  background-color: var(--color-card);
  transition: var(--transition);
}

.stat-value {
  font-size: 18px;
  font-weight: 700;
  color: var(--color-primary);
  margin-bottom: 2px;
}

.stat-label {
  font-size: 11px;
  color: var(--color-muted);
  font-weight: 500;
}

.view-profile-btn {
  width: 100%;
  padding: 14px 20px;
  background-color: var(--color-primary);
  color: #ffffff;
  border: none;
  border-radius: 12px;
  font-weight: 600;
  font-size: 14px;
  cursor: pointer;
  transition: var(--transition);
}

.view-profile-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(100, 116, 139, 0.4);
}

/* No results */
.no-results {
  text-align: center;
  padding: 64px 32px;
  background-color: var(--color-card);
  border-radius: 24px;
  border: 1px solid var(--color-border);
}

.no-results-icon {
  font-size: 64px;
  margin-bottom: 20px;
}

.no-results h3 {
  font-size: 24px;
  font-weight: 700;
  margin: 0 0 12px 0;
}

.no-results p {
  font-size: 16px;
  color: var(--color-muted);
  margin: 0;
}

/* Dashboard view */
.dashboard-view {
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.hero-section {
  background: linear-gradient(135deg, var(--color-card) 0%, var(--color-bg) 100%);
  border-radius: 32px;
  padding: 48px;
  text-align: center;
  border: 1px solid var(--color-border);
  position: relative;
  overflow: hidden;
}

.hero-bg-animation {
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: radial-gradient(circle, rgba(100, 116, 139, 0.1) 0%, transparent 70%);
  animation: rotate 20s linear infinite;
}

.hero-content {
  position: relative;
  z-index: 1;
}

.hero-icon {
  font-size: 80px;
  margin-bottom: 24px;
  animation: bounce 2s ease-in-out infinite;
}

.hero-section h2 {
  font-size: 36px;
  font-weight: 800;
  margin-bottom: 16px;
  background: linear-gradient(135deg, var(--color-text), var(--color-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  margin: 0 0 16px 0;
}

.hero-section p {
  font-size: 18px;
  margin-bottom: 32px;
  color: var(--color-muted);
  font-weight: 500;
  max-width: 600px;
  margin: 0 auto 32px auto;
}

.hero-actions {
  display: flex;
  gap: 16px;
  justify-content: center;
  flex-wrap: wrap;
}

.primary-btn {
  background: linear-gradient(135deg, #64748b, #475569);
  color: white;
  padding: 16px 32px;
  border-radius: 16px;
  font-weight: 700;
  font-size: 16px;
  border: none;
  cursor: pointer;
  transition: var(--transition);
  box-shadow: 0 8px 25px rgba(100, 116, 139, 0.3);
}

.primary-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 12px 30px rgba(100, 116, 139, 0.4);
}

.secondary-btn {
  background-color: transparent;
  color: var(--color-text);
  padding: 16px 32px;
  border-radius: 16px;
  font-weight: 700;
  font-size: 16px;
  border: 2px solid var(--color-border);
  cursor: pointer;
  transition: var(--transition);
}

.secondary-btn:hover {
  transform: translateY(-2px);
  background-color: var(--color-card);
}

.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
}

.feature-card {
  background-color: var(--color-card);
  border-radius: 20px;
  padding: 32px;
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-md);
  transition: var(--transition);
  cursor: pointer;
  animation: slideInUp 0.6s cubic-bezier(0.4, 0, 0.2, 1) both;
}

.feature-card:hover {
  transform: translateY(-4px);
  box-shadow: var(--shadow-xl);
}

.feature-icon {
  width: 60px;
  height: 60px;
  background: linear-gradient(135deg, #64748b, #94a3b8);
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 20px;
  font-size: 24px;
}

.feature-card h3 {
  font-size: 20px;
  font-weight: 700;
  margin: 0 0 12px 0;
}

.feature-card p {
  font-size: 14px;
  color: var(--color-muted);
  margin: 0;
  line-height: 1.6;
}

/* Profile detail view */
.profile-detail-view {
  min-height: 100vh;
  padding: 32px;
  background-color: var(--color-bg);
  transition: background-color 0.3s ease;
}

.back-button {
  margin-bottom: 32px;
  color: var(--color-primary);
  font-size: 16px;
  background: none;
  border: none;
  cursor: pointer;
  padding: 12px 0;
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  transition: color 0.2s ease;
}

.profile-detail-content {
  max-width: 1200px;
  margin: 0 auto;
}

.profile-main {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 64px;
}

@media (min-width: 1024px) {
  .profile-main {
    flex-direction: row;
    align-items: flex-start;
  }
}

.profile-avatar-section {
  text-align: center;
  display: flex;
  flex-direction: column;
  align-items: center;
}

.detail-avatar {
  width: 160px;
  height: 160px;
  background: linear-gradient(135deg, var(--color-primary), var(--color-primary-light));
  border-radius: 32px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-size: 64px;
  font-weight: bold;
  margin-bottom: 32px;
  box-shadow: var(--shadow-xl);
  animation: float 3s ease-in-out infinite;
}

.profile-info-section {
  flex: 1;
  display: flex;
  flex-direction: column;
  gap: 32px;
}

.profile-info-section h1 {
  font-size: 40px;
  font-weight: 800;
  margin: 0 0 12px 0;
  background: linear-gradient(135deg, var(--color-text), var(--color-primary));
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.detail-title {
  font-size: 22px;
  color: var(--color-muted);
  margin: 0 0 8px 0;
  font-weight: 600;
}

.detail-company {
  font-size: 18px;
  color: var(--color-muted);
  margin: 0;
  font-weight: 500;
}

.detail-stats {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
}

.detail-stat {
  padding: 24px;
  border-radius: 20px;
  text-align: center;
  background-color: var(--color-card);
  border: 1px solid var(--color-border);
  transition: transform 0.2s ease;
  cursor: pointer;
}

.detail-stat:hover {
  transform: translateY(-2px);
}

.detail-stat-value {
  font-size: 32px;
  font-weight: 800;
  color: var(--color-primary);
  margin-bottom: 8px;
}

.detail-stat-label {
  font-size: 14px;
  color: var(--color-muted);
  font-weight: 600;
}

.detail-actions {
  display: flex;
  gap: 16px;
}

/* QR Code */
.qr-code {
  width: 120px;
  height: 120px;
  background: linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%);
  border: 2px solid #cbd5e1;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify: center;
  flex-direction: column;
  position: relative;
  overflow: hidden;
  transform: scale(0.8);
  opacity: 0;
  transition: all 0.6s cubic-bezier(0.4, 0, 0.2, 1);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.08);
}

.qr-code.loaded {
  transform: scale(1);
  opacity: 1;
}

.qr-shine {
  position: absolute;
  inset: 0;
  background: linear-gradient(45deg, transparent 30%, rgba(255, 255, 255, 0.5) 50%, transparent 70%);
  transform: translateX(-100%);
  transition: transform 1s cubic-bezier(0.4, 0, 0.2, 1);
  transition-delay: 0.3s;
}

.qr-code.loaded .qr-shine {
  transform: translateX(100%);
}

.qr-pattern {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 2px;
  width: 72px;
  height: 72px;
  opacity: 0;
  transition: opacity 0.8s ease-in-out;
  transition-delay: 0.5s;
}

.qr-code.loaded .qr-pattern {
  opacity: 1;
}

.qr-cell {
  width: 100%;
  height: 100%;
  border-radius: 1px;
  transform: scale(0);
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.qr-code.loaded .qr-cell {
  transform: scale(1);
}

/* Modal */
.modal-overlay {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(8px);
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 60;
  padding: 20px;
  animation: fadeIn 0.3s ease-out;
}

.modal-content {
  border-radius: 24px;
  padding: 40px;
  max-width: 450px;
  width: 100%;
  background-color: var(--color-card);
  border: 1px solid var(--color-border);
  box-shadow: var(--shadow-2xl);
  animation: modalSlideIn 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  text-align: center;
}

.modal-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-bottom: 24px;
}

.modal-header h3 {
  font-size: 24px;
  font-weight: 800;
  margin: 0;
}

.close-modal {
  width: 40px;
  height: 40px;
  border-radius: 12px;
  background-color: var(--color-card);
  border: none;
  color: var(--color-muted);
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: var(--transition);
}

.modal-content p {
  font-size: 16px;
  color: var(--color-muted);
  margin: 0 0 32px 0;
}

.qr-display-container {
  display: flex;
  justify-content: center;
  margin-bottom: 32px;
}

.profile-url {
  background-color: var(--color-card);
  border-radius: 16px;
  padding: 20px;
  margin-bottom: 32px;
  border: 1px solid var(--color-border);
}

.profile-url p {
  font-size: 14px;
  color: var(--color-muted);
  margin: 0 0 8px 0;
  font-weight: 600;
}

.profile-url code {
  font-size: 13px;
  color: var(--color-muted);
  margin: 0;
  font-family: monospace;
  word-break: break-all;
}

.modal-actions {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;
}

/* Mobile backdrop */
.mobile-backdrop {
  position: fixed;
  inset: 0;
  background-color: rgba(15, 23, 42, 0.8);
  backdrop-filter: blur(4px);
  z-index: 40;
  animation: fadeIn 0.3s ease-out;
}

/* Animations */
@keyframes fadeIn {
  from { opacity: 0; }
  to { opacity: 1; }
}

@keyframes slideInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes modalSlideIn {
  from {
    opacity: 0;
    transform: translateY(-20px) scale(0.95);
  }
  to {
    opacity: 1;
    transform: translateY(0) scale(1);
  }
}

@keyframes bounce {
  0%, 100% { 
    transform: translateY(0); 
  }
  50% { 
    transform: translateY(-10px); 
  }
}

@keyframes glow {
  from { 
    box-shadow: 0 8px 25px rgba(100, 116, 139, 0.3); 
  }
  to { 
    box-shadow: 0 8px 35px rgba(100, 116, 139, 0.5); 
  }
}

@keyframes pulse {
  0%, 100% { 
    opacity: 1; 
  }
  50% { 
    opacity: 0.8; 
  }
}

@keyframes ping {
  75%, 100% {
    transform: scale(2);
    opacity: 0;
  }
}

@keyframes rotate {
  from { 
    transform: rotate(0deg); 
  }
  to { 
    transform: rotate(360deg); 
  }
}

@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-10px); }
}

/* Custom scrollbar */
::-webkit-scrollbar {
  width: 8px;
}

::-webkit-scrollbar-track {
  background: var(--color-card);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb {
  background: var(--color-primary);
  border-radius: 4px;
}

::-webkit-scrollbar-thumb:hover {
  background: var(--color-primary-light);
}

/* Focus styles */
button:focus-visible {
  outline: 2px solid var(--color-primary);
  outline-offset: 2px;
}

input:focus-visible {
  outline: none;
}

/* Enhanced hover effects */
button:not(:disabled):hover {
  transform: translateY(-1px);
}

button:not(:disabled):active {
  transform: translateY(0);
}

/* Mobile responsiveness */
@media (max-width: 768px) {
  .profiles-grid {
    grid-template-columns: 1fr;
  }
  
  .features-grid {
    grid-template-columns: 1fr;
  }
  
  .detail-stats {
    grid-template-columns: 1fr;
  }
  
  .hero-actions {
    flex-direction: column;
  }
  
  .modal-actions {
    grid-template-columns: 1fr;
  }
}

/* Reduced motion */
@media (prefers-reduced-motion: reduce) {
  * {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
  }
}
`;

// Add styles to document head
if (typeof document !== 'undefined') {
  const styleElement = document.createElement('style');
  styleElement.innerHTML = styles;
  document.head.appendChild(styleElement);
}

export default RaabtaApp;