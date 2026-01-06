
import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { 
  ShieldCheck, 
  LayoutDashboard, 
  Users, 
  FileText, 
  Settings, 
  LogOut, 
  Bell, 
  Menu as MenuIcon, 
  AlertTriangle, 
  Shield, 
  CheckSquare, 
  Zap, 
  Lock,
  Eye,
  EyeOff,
  History,
  ShieldAlert,
  ClipboardList,
  X,
  // Added missing icon imports for footer and features
  Globe,
  Mail,
  Phone,
  MapPin
} from 'lucide-react';
import { authService } from '../services/auth';
import { Button } from './UI';

// State management for demo/inspection mode (Global simulation)
export const useDemoMode = () => {
  const [isInspectionMode, setIsInspectionMode] = useState(() => {
    return localStorage.getItem('luxcomply_inspection_mode') === 'true';
  });

  const toggleInspection = () => {
    const newState = !isInspectionMode;
    setIsInspectionMode(newState);
    localStorage.setItem('luxcomply_inspection_mode', String(newState));
  };

  return { isInspectionMode, toggleInspection };
};

const USER_MENU_ITEMS = [
  { label: 'Overview', path: '/dashboard', icon: <LayoutDashboard size={20} /> },
  { label: 'Documents', path: '/dashboard/documents', icon: <FileText size={20} /> },
  { label: 'Alerts', path: '/dashboard/tasks', icon: <AlertTriangle size={20} /> },
  { label: 'Risk Portfolio', path: '/dashboard/risk', icon: <Shield size={20} /> },
];

const ADMIN_MENU_ITEMS = [
  { label: 'Review Control', path: '/admin', icon: <CheckSquare size={20} /> },
  { label: 'Standards', path: '/admin/standards', icon: <ClipboardList size={20} /> },
  { label: 'Audit Trail', path: '/admin/history', icon: <History size={20} /> },
  { label: 'Inspection Mode', path: '/admin/inspection', icon: <ShieldAlert size={20} className="text-brand-500" /> },
  { label: 'Automations', path: '/admin/automations', icon: <Zap size={20} /> },
  { label: 'Entity Settings', path: '/admin/settings', icon: <Settings size={20} /> },
];

const DashboardSidebar: React.FC<{ isOpen: boolean; isAdmin: boolean; isInspectionMode: boolean }> = ({ isOpen, isAdmin, isInspectionMode }) => {
  const location = useLocation();
  const menuItems = isAdmin ? ADMIN_MENU_ITEMS : USER_MENU_ITEMS;

  return (
    <aside 
      className={`hidden md:flex flex-col bg-brand-800 text-white transition-all duration-300 ease-in-out border-r border-brand-900 shadow-2xl h-full
        ${isOpen ? 'w-64' : 'w-20'}
      `}
    >
      <div className="h-16 flex items-center justify-center border-b border-brand-700 px-4 flex-shrink-0">
        <Link to="/dashboard" className="flex items-center space-x-2 overflow-hidden">
          <div className="bg-brand-700 p-1.5 rounded-lg">
              <ShieldCheck className="w-6 h-6 flex-shrink-0 text-brand-50" />
          </div>
          {isOpen && <span className="text-lg font-bold font-heading truncate">LuxComply</span>}
        </Link>
      </div>

      <nav className="p-4 space-y-2 flex-1 overflow-y-auto custom-scrollbar">
        {menuItems.map((item) => {
          const isActive = location.pathname === item.path;
          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors font-medium whitespace-nowrap
                ${isActive ? 'bg-brand-500 text-white shadow-lg' : 'text-brand-200 hover:text-white hover:bg-brand-700/50'}
                ${!isOpen ? 'justify-center' : ''}
              `}
              title={item.label}
            >
              {item.icon}
              {isOpen && <span>{item.label}</span>}
            </Link>
          );
        })}
      </nav>

      <div className="p-4 space-y-3 border-t border-brand-700 flex-shrink-0">
          <button 
            onClick={() => authService.logout()}
            className={`w-full flex items-center space-x-2 text-brand-200 hover:text-white transition-colors p-2 ${!isOpen && 'justify-center'}`}
          >
          <LogOut size={20} />
          {isOpen && <span>Sign Out</span>}
        </button>
      </div>
    </aside>
  );
};

const DashboardTopbar: React.FC<{ 
  sidebarOpen: boolean; 
  setSidebarOpen: (v: boolean) => void; 
  isAdmin: boolean;
  isInspectionMode: boolean;
  toggleInspection: () => void;
}> = ({ sidebarOpen, setSidebarOpen, isAdmin, isInspectionMode, toggleInspection }) => {
  const location = useLocation();
  const isInspectionRoute = location.pathname === '/admin/inspection';

  return (
    <div className="flex flex-col flex-shrink-0">
      {/* Demo Banner */}
      <div className="bg-status-warning text-brand-900 text-[10px] font-bold py-1 px-4 flex justify-between items-center uppercase tracking-widest z-50">
          <div className="flex items-center"><AlertTriangle size={12} className="mr-2" /> DEMO ENVIRONMENT — NON-PRODUCTION DATA</div>
          <div className="flex items-center space-x-4">
              <span className="opacity-60">EU SOVEREIGN REGION</span>
              <button 
                onClick={toggleInspection}
                className={`flex items-center px-2 py-0.5 rounded border ${isInspectionMode ? 'bg-brand-800 text-white border-brand-800' : 'bg-transparent border-brand-900/20'} transition-all`}
              >
                {isInspectionMode ? <EyeOff size={10} className="mr-1.5" /> : <Eye size={10} className="mr-1.5" />}
                {isInspectionMode ? 'Disable Global Inspection' : 'Enable CSSF Inspection Mode'}
              </button>
          </div>
      </div>

      <header className="h-16 bg-white border-b border-brand-100 flex items-center justify-between px-4 md:px-8 shadow-sm z-30">
        <div className="flex items-center space-x-4">
            <button onClick={() => setSidebarOpen(!sidebarOpen)} className="hidden md:block text-brand-600 hover:text-brand-800">
              <MenuIcon size={24} />
            </button>
            <h1 className="text-xl font-bold font-heading text-brand-800">
              {isInspectionRoute || isInspectionMode ? 'Regulatory Review Vault' : (isAdmin ? 'Admin Portal' : 'Compliance Dashboard')}
            </h1>
            {(isInspectionRoute || isInspectionMode) && (
              <span className="bg-status-error text-white px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-widest animate-pulse">Read Only Access</span>
            )}
        </div>

        <div className="flex items-center space-x-6">
          <div className="flex items-center space-x-3 border-l border-brand-100 pl-6">
            <div className="text-right hidden md:block">
              <div className="text-sm font-bold text-brand-800">Jane Doe</div>
              <div className="text-xs text-brand-500 font-medium">Head of Compliance</div>
            </div>
            <div className="w-10 h-10 rounded-full bg-brand-800 flex items-center justify-center text-white font-bold border-2 border-brand-500">
              JD
            </div>
          </div>
        </div>
      </header>
    </div>
  );
};

export const DashboardLayout: React.FC<{ children: React.ReactNode, isAdmin?: boolean }> = ({ children, isAdmin = false }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const { isInspectionMode, toggleInspection } = useDemoMode();

  return (
    <div className="flex h-screen bg-brand-50 font-sans overflow-hidden">
      <DashboardSidebar isOpen={sidebarOpen} isAdmin={isAdmin} isInspectionMode={isInspectionMode} />
      <div className="flex flex-col flex-1 min-w-0">
        <DashboardTopbar 
          sidebarOpen={sidebarOpen} 
          setSidebarOpen={setSidebarOpen} 
          isAdmin={isAdmin} 
          isInspectionMode={isInspectionMode}
          toggleInspection={toggleInspection}
        />
        <main className={`flex-1 overflow-y-auto p-4 md:p-8 pb-24 md:pb-8 ${(isInspectionMode || window.location.hash.includes('inspection')) ? 'bg-slate-100/50' : ''}`}>
          {children}
        </main>
      </div>
    </div>
  );
};

export const PublicLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { label: 'Features', path: '/features' },
    { label: 'Product', path: '/product' },
    { label: 'Pricing', path: '/pricing' },
    { label: 'About', path: '/about' },
  ];

  return (
    <div className="min-h-screen flex flex-col bg-white font-sans text-brand-800">
      {/* Global Navbar */}
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-brand-50">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
          <Link to="/" className="flex items-center space-x-2">
            <div className="bg-brand-800 p-1.5 rounded-lg shadow-sm">
              <ShieldCheck className="w-6 h-6 text-brand-500" />
            </div>
            <span className="text-2xl font-black font-heading text-brand-800 tracking-tight">LuxComply</span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`text-sm font-semibold transition-colors ${location.pathname === link.path ? 'text-brand-500' : 'text-brand-800 hover:text-brand-500'}`}
              >
                {link.label}
              </Link>
            ))}
            <div className="h-6 w-px bg-slate-200"></div>
            <Link to="/login">
              <Button variant="outline" size="sm">Sign In</Button>
            </Link>
            <Link to="/dashboard">
              <Button size="sm" className="shadow-lg shadow-brand-500/20">Request Demo</Button>
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="md:hidden text-brand-800" onClick={() => setIsMenuOpen(!isMenuOpen)}>
            {isMenuOpen ? <X size={24} /> : <MenuIcon size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-b border-brand-50 px-6 py-6 space-y-4 shadow-xl">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                onClick={() => setIsMenuOpen(false)}
                className="block text-lg font-bold text-brand-800"
              >
                {link.label}
              </Link>
            ))}
            <div className="pt-4 space-y-3">
              <Link to="/login" onClick={() => setIsMenuOpen(false)} className="block">
                <Button variant="outline" className="w-full">Sign In</Button>
              </Link>
              <Link to="/dashboard" onClick={() => setIsMenuOpen(false)} className="block">
                <Button className="w-full">Request Demo</Button>
              </Link>
            </div>
          </div>
        )}
      </nav>

      <main className="flex-1">
        {children}
      </main>

      <footer className="bg-brand-800 text-brand-50 pt-20 pb-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-12 pb-16 border-b border-brand-700/50">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <ShieldCheck className="w-8 h-8 text-brand-500" />
                <span className="text-2xl font-black font-heading tracking-tight">LuxComply</span>
              </Link>
              <p className="text-brand-200 max-w-sm leading-relaxed mb-6">
                Luxembourg's premier RegTech solution for small to medium-sized financial institutions. Sovereign data residency and CSSF-ready reporting.
              </p>
              <div className="flex space-x-4">
                 <div className="w-10 h-10 rounded-full bg-brand-700 flex items-center justify-center hover:bg-brand-600 cursor-pointer transition-colors"><Globe size={20} /></div>
                 <div className="w-10 h-10 rounded-full bg-brand-700 flex items-center justify-center hover:bg-brand-600 cursor-pointer transition-colors"><Shield size={20} /></div>
                 <div className="w-10 h-10 rounded-full bg-brand-700 flex items-center justify-center hover:bg-brand-600 cursor-pointer transition-colors"><Users size={20} /></div>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6 font-heading">Resources</h4>
              <ul className="space-y-4 text-brand-200 text-sm">
                <li><Link to="/features" className="hover:text-white transition-colors">Documentation</Link></li>
                <li><Link to="/resources" className="hover:text-white transition-colors">Knowledge Hub</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">Legal Mentions</Link></li>
                <li><Link to="/about" className="hover:text-white transition-colors">Privacy Policy</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-lg mb-6 font-heading">Contact</h4>
              <ul className="space-y-4 text-brand-200 text-sm">
                <li className="flex items-center"><Mail size={16} className="mr-3 text-brand-500" /> support@luxcomply.lu</li>
                <li className="flex items-center"><Phone size={16} className="mr-3 text-brand-500" /> +352 123 456 78</li>
                <li className="flex items-center"><MapPin size={16} className="mr-3 text-brand-500" /> Luxembourg, L-2540</li>
              </ul>
            </div>
          </div>
          <div className="mt-12 text-center text-xs text-brand-400 font-medium flex flex-col md:flex-row justify-between items-center gap-4">
            <p>© {new Date().getFullYear()} LuxComply S.A. | All Rights Reserved.</p>
            <div className="flex items-center space-x-2 text-[10px] uppercase tracking-widest opacity-60">
                <Lock size={12} />
                <span>Encrypted in Sovereign Cloud (EU)</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};
