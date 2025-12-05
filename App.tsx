import React, { useState, useMemo } from 'react';
import { Search, Gamepad2, LayoutGrid, Smartphone, Menu, ShieldCheck, Star, ArrowLeft, Download, Share2, MoreVertical, Bell } from 'lucide-react';
import { AppItem, ViewState } from './types';
import { MOCK_APPS, CATEGORIES } from './constants';
import { AppCard } from './components/AppCard';
import { AdminPanel } from './components/AdminPanel';

function App() {
  const [apps, setApps] = useState<AppItem[]>(MOCK_APPS);
  const [currentView, setCurrentView] = useState<ViewState>('home');
  const [selectedAppId, setSelectedAppId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Install Simulation State
  const [installingAppId, setInstallingAppId] = useState<string | null>(null);
  const [installProgress, setInstallProgress] = useState(0);
  const [installedApps, setInstalledApps] = useState<Set<string>>(new Set());

  const handleAddApp = (newApp: AppItem) => {
    setApps(prev => [newApp, ...prev]);
  };

  const filteredApps = useMemo(() => {
    return apps.filter(app => {
      const matchesSearch = app.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
                            app.developer.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesCategory = selectedCategory === 'All' || app.category === selectedCategory;
      const matchesView = currentView === 'games' ? app.category === 'Games' :
                          currentView === 'apps' ? app.category !== 'Games' : true;
      
      return matchesSearch && matchesCategory && matchesView;
    });
  }, [apps, searchQuery, selectedCategory, currentView]);

  const selectedApp = useMemo(() => apps.find(a => a.id === selectedAppId), [apps, selectedAppId]);

  const handleInstallClick = () => {
    if (!selectedApp) return;
    if (installingAppId === selectedApp.id) return; 

    setInstallingAppId(selectedApp.id);
    setInstallProgress(0);

    const interval = setInterval(() => {
        setInstallProgress(prev => {
            const next = prev + 5 + Math.random() * 10;
            if (next >= 100) {
                clearInterval(interval);
                setInstalledApps(prevSet => new Set(prevSet).add(selectedApp.id));
                setInstallingAppId(null);
                return 0;
            }
            return next;
        });
    }, 200);
  };

  const handleUninstallClick = () => {
      if(!selectedApp) return;
      setInstalledApps(prev => {
          const next = new Set(prev);
          next.delete(selectedApp.id);
          return next;
      });
  };

  const renderActionButtons = (isMobile: boolean) => {
      const isInstalled = selectedApp && installedApps.has(selectedApp.id);
      const isInstalling = selectedApp && installingAppId === selectedApp.id;

      if (isInstalled) {
          return (
              <div className={`flex gap-3 ${isMobile ? 'w-full' : ''}`}>
                  <button 
                      onClick={handleUninstallClick}
                      className={`flex-1 py-2.5 border border-gray-300 text-green-700 rounded-full font-medium hover:bg-green-50 transition-colors ${isMobile ? '' : 'px-8'}`}
                  >
                      Uninstall
                  </button>
                  <button 
                      onClick={() => alert(`Opening ${selectedApp?.name}...`)}
                      className={`flex-1 py-2.5 bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors shadow-sm ${isMobile ? '' : 'px-12'}`}
                  >
                      Open
                  </button>
              </div>
          );
      }

      if (isInstalling) {
           return (
              <button 
                  disabled
                  className={`bg-gray-100 text-gray-500 rounded-full font-medium cursor-wait flex items-center justify-center gap-2 ${isMobile ? 'w-full py-3' : 'px-12 py-2.5'}`}
              >
                  <div className="w-4 h-4 border-2 border-gray-400 border-t-transparent rounded-full animate-spin" />
                  {Math.round(installProgress)}%
              </button>
           );
      }

      return (
          <button 
              onClick={handleInstallClick}
              className={`bg-green-600 text-white rounded-full font-medium hover:bg-green-700 transition-colors shadow-sm active:scale-95 transform ${isMobile ? 'w-full py-3' : 'px-12 py-2.5'}`}
          >
              Install
          </button>
      );
  };

  const NavButton = ({ view, icon: Icon, label }: { view: ViewState, icon: any, label: string }) => (
    <button
      onClick={() => {
        setCurrentView(view);
        setSelectedAppId(null);
        setSidebarOpen(false);
      }}
      className={`flex items-center gap-4 px-6 py-3 w-full text-left rounded-r-full transition-colors ${
        currentView === view && !selectedAppId
          ? 'bg-green-100 text-green-800 font-medium' 
          : 'text-gray-600 hover:bg-gray-50'
      }`}
    >
      <Icon className={`w-5 h-5 ${currentView === view ? 'fill-current' : ''}`} />
      <span>{label}</span>
    </button>
  );

  return (
    <div className="min-h-screen bg-white flex flex-col md:flex-row">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 border-b bg-white sticky top-0 z-50">
        <button onClick={() => setSidebarOpen(!sidebarOpen)}><Menu className="w-6 h-6 text-gray-700" /></button>
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded bg-gradient-to-tr from-blue-400 to-green-400 flex items-center justify-center text-white font-bold">P</div>
            <span className="font-medium text-lg text-gray-600">Play Store</span>
        </div>
        <img src="https://picsum.photos/seed/user/32" className="w-8 h-8 rounded-full" alt="User" />
      </div>

      {/* Sidebar Navigation */}
      <aside className={`fixed inset-y-0 left-0 z-40 w-64 bg-white border-r transform transition-transform duration-300 ease-in-out md:translate-x-0 md:static ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className="p-6 flex items-center gap-3 mb-2">
             <svg className="w-8 h-8" viewBox="0 0 40 40" fill="none">
                <path d="M5.5 0.5L36.5 18.5L5.5 37.5V0.5Z" fill="#00D2FF"/>
                <path d="M5.5 0.5L25.5 22.5L5.5 37.5V0.5Z" fill="#00FF7F"/>
                <path d="M5.5 0.5L20.5 22.5L5.5 37.5V0.5Z" fill="#FFD700"/>
                <path d="M5.5 0.5L16.5 11.5L5.5 37.5V0.5Z" fill="#FF4500"/>
                <path fillRule="evenodd" clipRule="evenodd" d="M5.5 0.5L36.5 18.5L5.5 37.5V0.5ZM6.5 4.2V34.8L32.8 19.5L6.5 4.2Z" fill="url(#paint0_linear)"/>
                <defs>
                  <linearGradient id="paint0_linear" x1="5.5" y1="19" x2="36.5" y2="19" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#00A1FF"/>
                    <stop offset="1" stopColor="#00FF8F"/>
                  </linearGradient>
                </defs>
            </svg>
          <span className="text-xl font-medium text-gray-600">Google Play</span>
        </div>

        <nav className="space-y-1 pr-4">
          <NavButton view="home" icon={LayoutGrid} label="Home" />
          <NavButton view="games" icon={Gamepad2} label="Games" />
          <NavButton view="apps" icon={Smartphone} label="Apps" />
          <div className="my-4 border-t border-gray-100 mx-6"></div>
          <NavButton view="admin" icon={ShieldCheck} label="Admin Console" />
        </nav>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 h-[calc(100vh-64px)] md:h-screen overflow-y-auto relative">
        
        {/* Top Search Bar (Desktop) */}
        <div className="hidden md:flex items-center justify-between px-8 py-4 sticky top-0 bg-white/95 backdrop-blur-sm z-30">
          <div className="flex-1 max-w-2xl relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="w-5 h-5 text-gray-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search for apps & games" 
              className="w-full pl-12 pr-4 py-3 bg-gray-100 rounded-full focus:bg-white focus:ring-2 focus:ring-gray-200 focus:shadow-md outline-none transition-all placeholder-gray-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-6 ml-8">
             <button className="text-gray-600 hover:text-gray-900"><Bell className="w-6 h-6" /></button>
             <img src="https://picsum.photos/seed/user/40" className="w-9 h-9 rounded-full cursor-pointer hover:ring-2 ring-gray-200" alt="Profile" />
          </div>
        </div>

        {/* Content Router */}
        {currentView === 'admin' ? (
          <AdminPanel onAddApp={handleAddApp} />
        ) : selectedAppId && selectedApp ? (
          // App Details View
          <div className="animate-fade-in">
            <div className="max-w-5xl mx-auto pb-12">
               {/* Detail Header */}
               <div className="sticky top-0 md:top-20 z-20 bg-white px-4 py-2 md:hidden">
                    <button onClick={() => setSelectedAppId(null)} className="p-2 -ml-2 text-gray-700">
                        <ArrowLeft className="w-6 h-6" />
                    </button>
               </div>

               <div className="px-4 md:px-8 pt-6 md:pt-0">
                  <div className="md:hidden mb-6">
                       <div className="flex gap-4">
                            <img src={selectedApp.icon} className="w-20 h-20 rounded-2xl shadow-sm" alt="Icon" />
                            <div className="flex-1 min-w-0">
                                <h1 className="text-2xl font-bold text-gray-900 truncate">{selectedApp.name}</h1>
                                <p className="text-green-700 font-medium">{selectedApp.developer}</p>
                            </div>
                       </div>
                  </div>

                  {/* Desktop Header Layout */}
                  <div className="hidden md:flex gap-8 mb-8">
                       <button onClick={() => setSelectedAppId(null)} className="self-start p-2 -ml-2 rounded-full hover:bg-gray-100">
                            <ArrowLeft className="w-6 h-6 text-gray-600" />
                       </button>
                       <img src={selectedApp.icon} className="w-48 h-48 rounded-3xl shadow-sm" alt="Icon" />
                       <div className="flex-1 py-2">
                           <h1 className="text-4xl font-bold text-gray-900 mb-2">{selectedApp.name}</h1>
                           <p className="text-green-600 font-medium text-lg mb-6">{selectedApp.developer}</p>
                           <div className="flex items-center gap-8 mb-8">
                                <div className="flex flex-col items-center border-r pr-8 border-gray-200">
                                     <div className="flex items-center font-bold text-gray-800">
                                         {selectedApp.rating.toFixed(1)} <Star className="w-3 h-3 fill-current ml-1" />
                                     </div>
                                     <span className="text-xs text-gray-500">1M reviews</span>
                                </div>
                                <div className="flex flex-col items-center border-r pr-8 border-gray-200">
                                     <div className="font-bold text-gray-800">{selectedApp.downloads}</div>
                                     <span className="text-xs text-gray-500">Downloads</span>
                                </div>
                                <div className="flex flex-col items-center">
                                     <div className="font-bold text-gray-800">E</div>
                                     <span className="text-xs text-gray-500">Everyone</span>
                                </div>
                           </div>
                           <div className="flex gap-4">
                                {renderActionButtons(false)}
                                <button className="p-2.5 text-green-600 hover:bg-green-50 rounded-full">
                                    <Share2 className="w-6 h-6" />
                                </button>
                                <button className="p-2.5 text-gray-600 hover:bg-gray-50 rounded-full">
                                    <MoreVertical className="w-6 h-6" />
                                </button>
                           </div>
                       </div>
                  </div>
                  
                  {/* Mobile Actions */}
                  <div className="md:hidden flex flex-col gap-6 mb-8">
                        <div className="flex justify-between items-center text-sm text-gray-600">
                             <div className="flex items-center gap-1">
                                 <span className="font-bold text-gray-900">{selectedApp.rating.toFixed(1)}</span> <Star className="w-3 h-3 fill-gray-900 text-gray-900" />
                                 <span className="text-gray-400">|</span> 1M reviews
                             </div>
                             <div className="flex items-center gap-1">
                                  <span className="font-bold text-gray-900">{selectedApp.downloads}</span> Downloads
                             </div>
                             <div className="w-6 h-6 bg-gray-900 text-white text-xs font-bold flex items-center justify-center rounded-sm">E</div>
                        </div>
                        {renderActionButtons(true)}
                  </div>

                  {/* Screenshots */}
                  <div className="mb-8">
                        <div className="flex gap-4 overflow-x-auto pb-4 no-scrollbar snap-x">
                            {selectedApp.screenshots.map((src, i) => (
                                <img key={i} src={src} className="h-64 md:h-80 w-auto rounded-xl shadow-sm snap-center" alt="Screenshot" />
                            ))}
                        </div>
                  </div>

                  {/* Description */}
                  <div className="mb-8">
                       <div className="flex items-center justify-between mb-4">
                            <h3 className="text-xl font-bold text-gray-900">About this app</h3>
                            <button className="text-green-600 font-medium hover:bg-green-50 px-2 py-1 rounded">Arrow</button>
                       </div>
                       <p className="text-gray-600 leading-relaxed whitespace-pre-line">
                           {selectedApp.description}
                       </p>
                  </div>

                  {/* Tags */}
                  <div className="flex gap-3 flex-wrap">
                      <span className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-50 cursor-pointer">{selectedApp.category}</span>
                      <span className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-50 cursor-pointer">Offline</span>
                      <span className="px-3 py-1 bg-white border border-gray-300 rounded-full text-sm font-medium text-gray-600 hover:bg-gray-50 cursor-pointer">Single Player</span>
                  </div>
               </div>
            </div>
          </div>
        ) : (
          // Store Front
          <div className="px-4 md:px-8 pb-12">
            {/* Category Pills */}
            <div className="flex items-center gap-3 overflow-x-auto py-4 no-scrollbar mb-4 sticky top-16 md:top-0 bg-white z-20">
              {CATEGORIES.map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                    selectedCategory === cat 
                      ? 'bg-green-600 text-white shadow-md' 
                      : 'bg-white text-gray-600 border border-gray-300 hover:bg-gray-50'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Featured Section (Only on Home) */}
            {currentView === 'home' && selectedCategory === 'All' && !searchQuery && (
                <div className="mb-10">
                    <div className="flex items-center justify-between mb-4">
                        <h2 className="text-xl font-medium text-gray-900 flex items-center gap-2">Suggested for you</h2>
                        <button className="text-green-600 text-sm font-medium hover:bg-green-50 px-2 py-1 rounded">More</button>
                    </div>
                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {apps.slice(0, 3).map(app => (
                            <div key={`featured-${app.id}`} onClick={() => setSelectedAppId(app.id)} className="cursor-pointer group relative overflow-hidden rounded-xl bg-gray-900 aspect-video md:aspect-[2/1] shadow-md hover:shadow-xl transition-shadow">
                                <img src={app.screenshots[0]} alt={app.name} className="absolute inset-0 w-full h-full object-cover opacity-60 group-hover:opacity-40 transition-opacity" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/90 to-transparent p-6 flex flex-col justify-end">
                                    <div className="flex gap-4 items-end">
                                        <img src={app.icon} className="w-12 h-12 rounded-lg shadow-sm" alt="icon" />
                                        <div className="mb-1">
                                            <h3 className="text-white font-bold text-lg leading-tight">{app.name}</h3>
                                            <p className="text-gray-300 text-xs">{app.developer}</p>
                                        </div>
                                    </div>
                                    <p className="text-gray-300 text-sm mt-3 line-clamp-2">{app.description}</p>
                                </div>
                            </div>
                        ))}
                     </div>
                </div>
            )}

            {/* Grid List */}
            <div>
               <div className="flex items-center justify-between mb-4">
                    <h2 className="text-xl font-medium text-gray-900">
                        {searchQuery ? `Results for "${searchQuery}"` : 
                         selectedCategory !== 'All' ? `${selectedCategory} Apps` : 
                         currentView === 'games' ? 'Popular Games' : 'Recommended for you'}
                    </h2>
               </div>
               {filteredApps.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-x-4 gap-y-8">
                        {filteredApps.map(app => (
                        <AppCard 
                            key={app.id} 
                            app={app} 
                            onClick={setSelectedAppId} 
                            compact={false}
                        />
                        ))}
                    </div>
               ) : (
                   <div className="flex flex-col items-center justify-center py-20 text-gray-500">
                       <Search className="w-16 h-16 mb-4 opacity-20" />
                       <p className="text-lg">No apps found.</p>
                       <p className="text-sm">Try adjusting your search or filters.</p>
                   </div>
               )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}

export default App;