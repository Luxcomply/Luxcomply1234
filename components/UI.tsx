import React from 'react';
import { RiskLevel, TaskStatus, DocStatus } from '../types';
import { AlertCircle, CheckCircle, Clock, FileWarning, Loader2, XCircle } from 'lucide-react';

// --- Buttons ---
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'danger';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}) => {
  const baseStyle = "inline-flex items-center justify-center rounded-md font-heading font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none";
  
  const variants = {
    primary: "bg-brand-800 text-white hover:bg-brand-900 focus:ring-brand-500", // Deep Navy
    secondary: "bg-brand-500 text-white hover:bg-brand-600 focus:ring-brand-500", // Soft Teal
    outline: "border border-slate-300 bg-transparent hover:bg-brand-50 text-slate-700 focus:ring-slate-500",
    danger: "bg-status-error text-white hover:bg-red-700 focus:ring-red-500"
  };

  const sizes = {
    sm: "h-8 px-3 text-xs",
    md: "h-10 px-4 py-2 text-sm",
    lg: "h-12 px-6 text-base"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${sizes[size]} ${className}`} 
      {...props}
    >
      {children}
    </button>
  );
};

// --- Badges ---
export const RiskBadge: React.FC<{ level: RiskLevel }> = ({ level }) => {
  // Mapping Risk Levels to Status Colors
  const styles = {
    [RiskLevel.LOW]: { bg: "bg-status-success/10", text: "text-status-success", dot: "bg-status-success" }, // Success Green
    [RiskLevel.MEDIUM]: { bg: "bg-status-warning/10", text: "text-status-warning", dot: "bg-status-warning" }, // Warning Orange/Yellow
    [RiskLevel.HIGH]: { bg: "bg-[#E74C3C]/10", text: "text-[#E74C3C]", dot: "bg-[#E74C3C]" }, // Error Red (using custom hex to match exactly if needed)
    [RiskLevel.CRITICAL]: { bg: "bg-red-900/10", text: "text-red-900", dot: "bg-red-900" }, // Darker Red for Critical
  };

  const style = styles[level] || styles[RiskLevel.LOW];

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold font-heading ${style.bg} ${style.text}`}>
      <span className={`w-1.5 h-1.5 rounded-full mr-1.5 ${style.dot}`}></span>
      {level}
    </span>
  );
};

export const StatusBadge: React.FC<{ status: TaskStatus | DocStatus }> = ({ status }) => {
  let colorClass = "bg-slate-100 text-slate-800";
  let Icon = Clock;
  let iconColor = "text-slate-500";
  let animate = false;

  switch (status) {
    case TaskStatus.COMPLETED:
    case DocStatus.COMPLETE:
      colorClass = "bg-status-success/10 text-status-success border border-status-success/20";
      iconColor = "text-status-success";
      Icon = CheckCircle;
      break;
    case TaskStatus.IN_PROGRESS:
      colorClass = "bg-status-info/10 text-status-info border border-status-info/20";
      iconColor = "text-status-info";
      Icon = Clock;
      break;
    case DocStatus.PROCESSING:
      colorClass = "bg-blue-50 text-blue-600 border border-blue-200";
      iconColor = "text-blue-500";
      Icon = Loader2;
      animate = true;
      break;
    case TaskStatus.OVERDUE:
    case DocStatus.MISSING:
    case DocStatus.EXPIRED:
      colorClass = "bg-status-error/10 text-status-error border border-status-error/20";
      iconColor = "text-status-error";
      Icon = status === DocStatus.EXPIRED ? XCircle : AlertCircle;
      break;
    case DocStatus.NEEDS_CORRECTION:
      colorClass = "bg-status-error/10 text-status-error border border-status-error/20";
      iconColor = "text-status-error";
      Icon = FileWarning;
      break;
    case DocStatus.EXPIRING_SOON:
      colorClass = "bg-status-warning/10 text-status-warning border border-status-warning/20";
      iconColor = "text-status-warning";
      Icon = Clock;
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-semibold font-heading ${colorClass}`}>
      <Icon className={`w-3 h-3 mr-1.5 ${iconColor} ${animate ? 'animate-spin' : ''}`} />
      {status}
    </span>
  );
};

// --- Cards ---
export const Card: React.FC<{ children: React.ReactNode, className?: string }> = ({ children, className = '' }) => (
  <div className={`bg-white rounded-lg border border-brand-50 shadow-sm ${className}`}>
    {children}
  </div>
);

// --- Inputs ---
interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
}

export const Input: React.FC<InputProps> = ({ label, className = '', ...props }) => (
  <div className="w-full">
    {label && <label className="block text-sm font-semibold text-brand-800 mb-1">{label}</label>}
    <input 
      className={`w-full rounded-md border border-slate-300 px-3 py-2 text-sm placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500 disabled:cursor-not-allowed disabled:opacity-50 ${className}`}
      {...props}
    />
  </div>
);

// --- Toggle Switch ---
export const Toggle: React.FC<{ checked: boolean; onChange: (checked: boolean) => void; label?: string }> = ({ checked, onChange, label }) => (
  <div className="flex items-center justify-between">
    {label && <span className="text-sm font-medium text-brand-800">{label}</span>}
    <button
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-brand-500 focus:ring-offset-2 ${
        checked ? 'bg-brand-600' : 'bg-slate-200'
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white transition-transform ${
          checked ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  </div>
);