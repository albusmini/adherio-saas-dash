import React, { useState, useEffect } from 'react';
import { 
  LayoutDashboard, 
  Briefcase, 
  ShieldCheck, 
  Calculator, 
  Users, 
  Receipt, 
  Settings, 
  Bell, 
  Search, 
  MessageSquare, 
  CheckCircle2, 
  AlertCircle, 
  Clock, 
  FileText, 
  TrendingUp, 
  TrendingDown, 
  Menu,
  X,
  Download,
  ChevronRight,
  Plus,
  ArrowUpRight,
  Filter,
  MoreHorizontal,
  Wallet,
  Building2,
  Lock,
  LogOut,
  IndianRupee,
  PieChart as PieChartIcon,
  Truck,
  FileCheck,
  RefreshCw,
  Landmark,
  Headphones,
  UserCog
} from 'lucide-react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend
} from 'recharts';

// --- Mock Data ---

const INITIAL_CASH_FLOW = [
  { name: 'Jan', income: 400000, expense: 240000 },
  { name: 'Feb', income: 300000, expense: 139800 },
  { name: 'Mar', income: 200000, expense: 980000 },
  { name: 'Apr', income: 278000, expense: 390800 },
  { name: 'May', income: 189000, expense: 480000 },
  { name: 'Jun', income: 239000, expense: 380000 },
  { name: 'Jul', income: 349000, expense: 430000 },
];

const INITIAL_TASKS = [
  { id: 1, title: 'Approve November Payroll', due: 'Today', type: 'urgent' },
  { id: 2, title: 'Reconcile 3 Mismatched Invoices', due: 'Tomorrow', type: 'urgent' },
  { id: 3, title: 'GST GSTR-1 Filing', due: '11 Nov', type: 'upcoming' },
];

const INITIAL_EMPLOYEES = [
  { id: 1, name: 'Aarav Patel', role: 'Senior Dev', salary: 120000, status: 'Active', department: 'Engineering', joinDate: '12 Jan 2023' },
  { id: 2, name: 'Sneha Gupta', role: 'UI/UX Designer', salary: 85000, status: 'Active', department: 'Design', joinDate: '04 Mar 2023' },
  { id: 3, name: 'Rohan Kumar', role: 'Marketing Lead', salary: 60000, status: 'On Leave', department: 'Marketing', joinDate: '22 Jun 2024' },
  { id: 4, name: 'Priya Sharma', role: 'HR Manager', salary: 75000, status: 'Active', department: 'HR', joinDate: '10 Aug 2023' },
];

const INITIAL_TRANSACTIONS = [
  { id: 1, desc: 'AWS Web Services', date: '2023-10-23', amount: 14500, type: 'expense', category: 'Software', status: 'Reconciled', vendor: 'Amazon Web Services' },
  { id: 2, desc: 'Client Payment - TechCorp', date: '2023-10-22', amount: 150000, type: 'income', category: 'Sales', status: 'Reconciled', vendor: 'TechCorp India' },
  { id: 3, desc: 'WeWork Office Rent', date: '2023-10-20', amount: 45000, type: 'expense', category: 'Office', status: 'Pending', vendor: 'WeWork India' },
  { id: 4, desc: 'Zoho Books Subscription', date: '2023-10-18', amount: 2400, type: 'expense', category: 'Software', status: 'Reconciled', vendor: 'Zoho Corp' },
];

const INITIAL_VENDORS = [
  { id: 1, name: 'WeWork India', category: 'Office Rent', due: 45000, status: 'Overdue', gst: '29AAAAA1234A1Z5' },
  { id: 2, name: 'Dell Technologies', category: 'Hardware', due: 120000, status: 'Due in 5 days', gst: '29BBBBB1234B1Z5' },
  { id: 3, name: 'Zoho Corp', category: 'Software', due: 2400, status: 'Paid', gst: '29CCCCC1234C1Z5' },
];

const INITIAL_SHAREHOLDERS = [
  { name: 'Founders', value: 60, color: '#4f46e5' },
  { name: 'Angel Investors', value: 25, color: '#8b5cf6' },
  { name: 'ESOP Pool', value: 15, color: '#fb7185' },
];

const GST_RECON_DATA = [
  { id: 1, invoice: 'INV-2024-001', vendor: 'ABC Logistics', myBook: 12000, portal: 12000, status: 'Matched' },
  { id: 2, invoice: 'INV-2024-002', vendor: 'Tech Solutions', myBook: 45000, portal: 0, status: 'Missing in Portal' },
  { id: 3, invoice: 'INV-2024-003', vendor: 'Office Mart', myBook: 2500, portal: 2500, status: 'Matched' },
  { id: 4, invoice: 'INV-2024-004', vendor: 'Cloud Services', myBook: 18000, portal: 15000, status: 'Mismatch' },
];

// --- Reusable Components ---

const SidebarItem = ({ icon: Icon, label, isActive, onClick, collapsed }) => (
  <button
    onClick={onClick}
    className={`flex items-center w-full p-3 mb-1 transition-all duration-200 rounded-lg group ${
      isActive 
        ? 'bg-indigo-50 text-indigo-600' 
        : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
    }`}
  >
    <Icon size={20} strokeWidth={isActive ? 2.5 : 2} />
    {!collapsed && (
      <span className={`ml-3 text-sm font-medium ${isActive ? 'font-semibold' : ''}`}>
        {label}
      </span>
    )}
    {isActive && !collapsed && (
      <div className="ml-auto w-1.5 h-1.5 bg-indigo-600 rounded-full" />
    )}
  </button>
);

const StatCard = ({ title, value, subtext, trend, icon: Icon, trendUp }) => (
  <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_-3px_rgba(6,81,237,0.1)] border border-slate-100 hover:border-indigo-100 transition-all">
    <div className="flex justify-between items-start mb-4">
      <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
        <Icon size={20} />
      </div>
      {trend && (
        <div className={`flex items-center text-xs font-medium px-2 py-1 rounded-full ${trendUp ? 'bg-green-50 text-green-600' : 'bg-red-50 text-red-600'}`}>
          {trendUp ? <TrendingUp size={12} className="mr-1" /> : <TrendingDown size={12} className="mr-1" />}
          {trend}
        </div>
      )}
    </div>
    <h3 className="text-slate-500 text-sm font-medium mb-1">{title}</h3>
    <div className="text-2xl font-bold text-slate-900 mb-1">{value}</div>
    <p className="text-xs text-slate-400">{subtext}</p>
  </div>
);

const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg mx-4 overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center">
          <h3 className="text-lg font-semibold text-slate-800">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 transition-colors">
            <X size={20} />
          </button>
        </div>
        <div className="p-6">
          {children}
        </div>
      </div>
    </div>
  );
};

// --- Views ---

const DashboardView = ({ tasks }) => (
  <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
    <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
      <div className="md:col-span-4 bg-gradient-to-r from-indigo-600 to-indigo-800 p-8 rounded-xl text-white shadow-xl flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold mb-2">Welcome back, Abhi</h2>
          <p className="text-indigo-100">You have {tasks.length} critical compliance tasks pending for this week.</p>
        </div>
        <div className="hidden md:flex gap-4">
          <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-medium backdrop-blur-sm">View Calendar</button>
          <button className="px-4 py-2 bg-white text-indigo-700 rounded-lg text-sm font-bold shadow-lg">Run Payroll</button>
        </div>
      </div>
      <StatCard title="Bank Balance" value="₹12,40,500" subtext="Updated 2 mins ago" trend="+12.5%" trendUp={true} icon={Landmark} />
      <StatCard title="Burn Rate" value="₹2,10,000" subtext="Monthly average" trend="-5.2%" trendUp={false} icon={TrendingDown} />
      <StatCard title="Compliance" value="92/100" subtext="All filings on track" icon={ShieldCheck} />
      <StatCard title="Pending Invoices" value="3" subtext="₹1,67,400 Due" icon={FileText} />
    </div>

     {/* Main Content Grid */}
     <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-slate-800">Cash Flow Runway</h3>
          <select className="bg-slate-50 border-none text-xs text-slate-500 rounded-md px-2 py-1">
            <option>Last 6 Months</option>
            <option>YTD</option>
          </select>
        </div>
        <div className="h-64">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={INITIAL_CASH_FLOW}>
              <defs>
                <linearGradient id="colorIncome" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1}/>
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
              <Tooltip 
                contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
              />
              <Area type="monotone" dataKey="income" stroke="#4f46e5" strokeWidth={2} fillOpacity={1} fill="url(#colorIncome)" />
              <Area type="monotone" dataKey="expense" stroke="#fb7185" strokeWidth={2} fill="transparent" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-slate-800">Action Stream</h3>
          <span className="text-xs text-indigo-600 font-medium cursor-pointer hover:underline">View All</span>
        </div>
        <div className="space-y-4">
          {tasks.map((task) => (
            <div key={task.id} className="flex items-start gap-3 p-3 hover:bg-slate-50 rounded-lg transition-colors group cursor-pointer border border-transparent hover:border-slate-100">
              <div className={`mt-1 w-2 h-2 rounded-full ${task.type === 'urgent' ? 'bg-red-500' : 'bg-indigo-500'}`} />
              <div className="flex-1">
                <h4 className="text-sm font-medium text-slate-800 group-hover:text-indigo-700">{task.title}</h4>
                <p className="text-xs text-slate-500">Due: {task.due}</p>
              </div>
              <ChevronRight size={16} className="text-slate-300 group-hover:text-indigo-400" />
            </div>
          ))}
          
          <div className="mt-6 p-3 bg-indigo-50/50 rounded-lg border border-indigo-100 flex gap-3">
            <div className="p-1.5 bg-indigo-100 rounded text-indigo-600 h-fit">
              <AlertCircle size={14} />
            </div>
            <div>
              <h5 className="text-xs font-bold text-indigo-800 mb-1">AI Insight</h5>
              <p className="text-xs text-indigo-700/80 leading-relaxed">
                Your GST liability is projected to be 15% higher this month due to the large invoice from TechCorp.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);

const IncorporationView = () => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-xl font-bold text-slate-800">Incorporation Status</h2>
          <p className="text-slate-500 text-sm mt-1">Private Limited Company • Application #INC-2025-882</p>
        </div>
        <span className="px-3 py-1 bg-amber-50 text-amber-700 text-xs font-bold rounded-full border border-amber-100">
          In Progress
        </span>
      </div>

      <div className="relative">
        <div className="absolute top-5 w-full h-0.5 bg-slate-100 z-0"></div>
        <div className="grid grid-cols-5 gap-4 relative z-10">
          {[
            { step: 1, label: "Name Approval", status: "done", date: "20 Oct" },
            { step: 2, label: "DSC & DIN", status: "done", date: "22 Oct" },
            { step: 3, label: "MoA & AoA", status: "current", date: "In Review" },
            { step: 4, label: "Incorporation", status: "pending", date: "--" },
            { step: 5, label: "PAN & TAN", status: "pending", date: "--" },
          ].map((item, idx) => (
            <div key={idx} className="flex flex-col items-center text-center">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center border-4 mb-3 transition-colors duration-300 ${
                item.status === 'done' ? 'bg-green-500 border-green-100 text-white' :
                item.status === 'current' ? 'bg-indigo-600 border-indigo-100 text-white shadow-lg shadow-indigo-200' :
                'bg-white border-slate-200 text-slate-300'
              }`}>
                {item.status === 'done' ? <CheckCircle2 size={18} /> : <span className="text-sm font-bold">{item.step}</span>}
              </div>
              <h4 className={`text-xs font-medium ${item.status === 'current' ? 'text-indigo-700' : 'text-slate-600'}`}>{item.label}</h4>
              <p className="text-[10px] text-slate-400 mt-1">{item.date}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-12 pt-8 border-t border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-4 flex items-center">
          <FileText size={18} className="mr-2 text-slate-400" /> Document Vault
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {['Name Approval Letter', 'Director Digital Signatures', 'Utility Bill Proof'].map((doc, i) => (
            <div key={i} className="flex items-center justify-between p-3 border border-slate-200 rounded-lg hover:border-indigo-200 hover:bg-indigo-50/30 transition cursor-pointer group">
              <div className="flex items-center gap-3">
                <div className="bg-red-50 text-red-500 p-2 rounded">
                  <FileText size={16} />
                </div>
                <span className="text-sm text-slate-700 font-medium">{doc}</span>
              </div>
              <Download size={16} className="text-slate-300 group-hover:text-indigo-500" />
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);

const EquityView = () => (
  <div className="space-y-6 animate-in fade-in duration-500">
    <div className="flex justify-between items-center">
      <h2 className="text-xl font-bold text-slate-800">Cap Table & Equity</h2>
      <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
        Issue New Shares
      </button>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      {/* Chart Section */}
      <div className="lg:col-span-1 bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col items-center justify-center">
        <h3 className="font-semibold text-slate-800 mb-4 w-full text-left">Ownership Split</h3>
        <div className="w-full h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={INITIAL_SHAREHOLDERS}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
              >
                {INITIAL_SHAREHOLDERS.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={entry.color} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
        <div className="mt-4 text-center">
          <p className="text-slate-500 text-xs">Total Authorized Capital</p>
          <p className="text-lg font-bold text-slate-800">₹10,00,000</p>
        </div>
      </div>

      {/* Shareholders Table */}
      <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
        <h3 className="font-semibold text-slate-800 mb-6">Shareholders Register</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-6 py-4 font-semibold">Shareholder</th>
                <th className="px-6 py-4 font-semibold">Class</th>
                <th className="px-6 py-4 font-semibold">Shares</th>
                <th className="px-6 py-4 font-semibold text-right">Ownership</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {[
                { name: 'Arjun Mehta', role: 'Founder', class: 'Common', shares: '60,000', pct: '60%' },
                { name: 'Venture Catalysts', role: 'Investor', class: 'Preferred (Series A)', shares: '25,000', pct: '25%' },
                { name: 'Employee Pool', role: 'Trust', class: 'Common (Options)', shares: '15,000', pct: '15%' },
              ].map((sh, i) => (
                <tr key={i} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4">
                    <p className="font-medium text-slate-800">{sh.name}</p>
                    <p className="text-xs text-slate-400">{sh.role}</p>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{sh.class}</td>
                  <td className="px-6 py-4 text-slate-800 font-medium">{sh.shares}</td>
                  <td className="px-6 py-4 text-right text-indigo-600 font-bold">{sh.pct}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
);

const ComplianceView = () => {
  const [activeSubTab, setActiveSubTab] = useState('calendar');

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex gap-4 border-b border-slate-200">
        <button 
          onClick={() => setActiveSubTab('calendar')}
          className={`pb-3 text-sm font-medium transition-colors ${activeSubTab === 'calendar' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
        >
          Filings Calendar
        </button>
        <button 
          onClick={() => setActiveSubTab('reconciliation')}
          className={`pb-3 text-sm font-medium transition-colors ${activeSubTab === 'reconciliation' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
        >
          GST Reconciliation (GSTR-2A)
        </button>
      </div>

      {activeSubTab === 'calendar' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white p-6 rounded-xl shadow-sm border border-slate-100">
            <h3 className="font-semibold text-slate-800 mb-6">Regulatory Calendar (Nov 2025)</h3>
            <div className="space-y-6 relative">
              <div className="absolute left-[27px] top-0 bottom-0 w-0.5 bg-slate-100"></div>
              {[
                { day: '07', month: 'NOV', title: 'TDS Payment', desc: 'Deposit Tax Deducted at Source for Oct 2025', status: 'done' },
                { day: '11', month: 'NOV', title: 'GSTR-1 Filing', desc: 'Outward supplies return for monthly filers', status: 'urgent' },
                { day: '15', month: 'NOV', title: 'PF/ESIC Payment', desc: 'Provident Fund deposit due', status: 'upcoming' },
              ].map((event, idx) => (
                <div key={idx} className="flex items-start gap-6 relative z-10">
                  <div className="flex flex-col items-center bg-white min-w-[54px]">
                    <span className="text-xs font-bold text-slate-400">{event.month}</span>
                    <span className={`text-xl font-bold ${event.status === 'urgent' ? 'text-red-500' : event.status === 'done' ? 'text-green-500' : 'text-slate-700'}`}>{event.day}</span>
                  </div>
                  <div className={`flex-1 p-4 rounded-lg border ${
                    event.status === 'urgent' ? 'bg-red-50 border-red-100' :
                    event.status === 'done' ? 'bg-slate-50 border-slate-100 opacity-70' :
                    'bg-white border-slate-200'
                  }`}>
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className={`font-semibold text-sm ${event.status === 'urgent' ? 'text-red-800' : 'text-slate-800'}`}>{event.title}</h4>
                        <p className="text-xs text-slate-500 mt-1">{event.desc}</p>
                      </div>
                      {event.status === 'urgent' && (
                        <button className="px-3 py-1 bg-red-600 text-white text-xs font-medium rounded shadow-sm hover:bg-red-700">File Now</button>
                      )}
                      {event.status === 'done' && (
                        <span className="flex items-center text-xs text-green-600 font-medium"><CheckCircle2 size={14} className="mr-1"/> Filed</span>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="space-y-6">
            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-6 rounded-xl text-white shadow-lg">
              <div className="flex items-center gap-3 mb-3">
                <div className="bg-white/10 p-2 rounded-lg">
                   <FileText size={20} className="text-indigo-300" />
                </div>
                <h3 className="font-semibold">E-Invoice Generator</h3>
              </div>
              <p className="text-xs text-slate-300 mb-4">
                Instantly generate IRN and QR codes for invoices {'>'} ₹5Cr turnover.
              </p>
              <button className="w-full py-2 bg-indigo-500 hover:bg-indigo-600 rounded-lg text-xs font-medium transition-colors">
                Generate IRN
              </button>
            </div>
             <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
              <h3 className="font-semibold text-slate-800 mb-4">Registrations</h3>
              <div className="space-y-4">
                {[
                  { label: 'GST Registration', id: '29AAAAA0000A1Z5', status: 'Active' },
                  { label: 'Udyam Aadhar', id: 'UDYAM-KR-00-00000', status: 'Active' },
                  { label: 'IEC Code', id: 'AAACA1234E', status: 'Active' },
                  { label: 'Professional Tax', id: 'Pending', status: 'Pending' }
                ].map((reg, i) => (
                  <div key={i} className="flex justify-between items-center pb-3 border-b border-slate-50 last:border-0">
                    <div>
                      <p className="text-sm font-medium text-slate-700">{reg.label}</p>
                      <p className="text-xs text-slate-400">{reg.id}</p>
                    </div>
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                      reg.status === 'Active' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {reg.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {activeSubTab === 'reconciliation' && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h3 className="font-semibold text-slate-800">GSTR-2A/2B Reconciliation</h3>
              <p className="text-xs text-slate-500">Comparing your Purchase Register vs Govt Portal</p>
            </div>
            <div className="flex gap-2">
              <button className="px-3 py-1.5 border border-slate-200 rounded-lg text-sm text-slate-600 flex items-center gap-2 hover:bg-slate-50">
                <RefreshCw size={14} /> Refresh from Portal
              </button>
              <button className="px-3 py-1.5 bg-indigo-50 text-indigo-700 rounded-lg text-sm font-medium hover:bg-indigo-100">
                Download Report
              </button>
            </div>
          </div>

          <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-4 py-3 font-semibold border-b">Invoice</th>
                <th className="px-4 py-3 font-semibold border-b">Vendor</th>
                <th className="px-4 py-3 font-semibold border-b text-right bg-blue-50/50">My Books (ITC)</th>
                <th className="px-4 py-3 font-semibold border-b text-right bg-amber-50/50">Govt Portal (2B)</th>
                <th className="px-4 py-3 font-semibold border-b">Status</th>
                <th className="px-4 py-3 font-semibold border-b">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {GST_RECON_DATA.map((row) => (
                <tr key={row.id} className="hover:bg-slate-50/50">
                  <td className="px-4 py-3 text-slate-600">{row.invoice}</td>
                  <td className="px-4 py-3 font-medium text-slate-800">{row.vendor}</td>
                  <td className="px-4 py-3 text-right bg-blue-50/30">₹{row.myBook.toLocaleString()}</td>
                  <td className="px-4 py-3 text-right bg-amber-50/30">₹{row.portal.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                      row.status === 'Matched' ? 'bg-green-100 text-green-700' : 
                      row.status.includes('Missing') ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {row.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-indigo-600 text-xs font-medium cursor-pointer hover:underline">
                    {row.status !== 'Matched' ? 'Send Reminder' : ''}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const BookkeepingView = ({ transactions, onAddTransaction }) => {
  const [subTab, setSubTab] = useState('ledger');
  const [vendors, setVendors] = useState(INITIAL_VENDORS);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newTx, setNewTx] = useState({ desc: '', amount: '', type: 'expense', category: 'General' });

  const payVendor = (id) => {
    setVendors(vendors.map(v => v.id === id ? { ...v, status: 'Paid', due: 0 } : v));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddTransaction({
      ...newTx,
      id: Date.now(),
      date: new Date().toISOString().split('T')[0],
      amount: Number(newTx.amount),
      status: 'Pending',
      vendor: 'Manual Entry'
    });
    setIsModalOpen(false);
    setNewTx({ desc: '', amount: '', type: 'expense', category: 'General' });
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex gap-4 border-b border-slate-200">
         {['ledger', 'payables'].map(tab => (
           <button 
            key={tab}
            onClick={() => setSubTab(tab)}
            className={`pb-3 text-sm font-medium capitalize transition-colors ${subTab === tab ? 'text-indigo-600 border-b-2 border-indigo-600' : 'text-slate-500 hover:text-slate-800'}`}
          >
            {tab === 'ledger' ? 'Transactions' : 'Vendor Payables'}
          </button>
         ))}
      </div>

      {subTab === 'ledger' ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <StatCard title="Total Income" value="₹4,50,000" subtext="This Month" trend="+8%" trendUp={true} icon={TrendingUp} />
            <StatCard title="Total Expenses" value="₹2,10,000" subtext="This Month" trend="+12%" trendUp={false} icon={TrendingDown} />
            <StatCard title="Net Profit" value="₹2,40,000" subtext="This Month" icon={Wallet} />
          </div>

          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-800">Recent Transactions</h2>
              <button 
                onClick={() => setIsModalOpen(true)}
                className="px-4 py-2 bg-indigo-600 text-white text-sm font-medium rounded-lg hover:bg-indigo-700 transition-colors flex items-center gap-2"
              >
                <Plus size={16} /> Add New
              </button>
            </div>
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
                <tr>
                  <th className="px-6 py-4 font-semibold">Date</th>
                  <th className="px-6 py-4 font-semibold">Description</th>
                  <th className="px-6 py-4 font-semibold text-right">Amount</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 text-sm">
                {transactions.map((tx) => (
                  <tr key={tx.id} className="hover:bg-slate-50/50">
                    <td className="px-6 py-4 text-slate-500">{tx.date}</td>
                    <td className="px-6 py-4 font-medium text-slate-800">{tx.desc}</td>
                    <td className={`px-6 py-4 font-bold text-right ${tx.type === 'income' ? 'text-green-600' : 'text-slate-900'}`}>
                      {tx.type === 'income' ? '+' : '-'}₹{tx.amount.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Transaction">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Description</label>
                <input 
                  required
                  type="text" 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                  placeholder="e.g. Office Supplies"
                  value={newTx.desc}
                  onChange={e => setNewTx({...newTx, desc: e.target.value})}
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Amount (₹)</label>
                  <input 
                    required
                    type="number" 
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                    placeholder="0.00"
                    value={newTx.amount}
                    onChange={e => setNewTx({...newTx, amount: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">Type</label>
                  <select 
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white"
                    value={newTx.type}
                    onChange={e => setNewTx({...newTx, type: e.target.value})}
                  >
                    <option value="expense">Expense</option>
                    <option value="income">Income</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Category</label>
                <select 
                  className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white"
                  value={newTx.category}
                  onChange={e => setNewTx({...newTx, category: e.target.value})}
                >
                  <option>General</option>
                  <option>Office</option>
                  <option>Software</option>
                  <option>Sales</option>
                  <option>Travel</option>
                  <option>Services</option>
                </select>
              </div>
              <div className="pt-4 flex justify-end gap-3">
                <button 
                  type="button" 
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors"
                >
                  Cancel
                </button>
                <button 
                  type="submit" 
                  className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
                >
                  Save Transaction
                </button>
              </div>
            </form>
          </Modal>
        </>
      ) : (
        <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-800">Unpaid Vendor Bills</h2>
            <button className="px-4 py-2 border border-indigo-200 text-indigo-700 text-sm font-medium rounded-lg hover:bg-indigo-50 flex items-center gap-2">
              <Plus size={16} /> Add Vendor
            </button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-6 py-4 font-semibold">Vendor</th>
                <th className="px-6 py-4 font-semibold">Category</th>
                <th className="px-6 py-4 font-semibold">GSTIN</th>
                <th className="px-6 py-4 font-semibold text-right">Amount Due</th>
                <th className="px-6 py-4 font-semibold">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {vendors.map((v) => (
                <tr key={v.id} className="hover:bg-slate-50/50">
                  <td className="px-6 py-4 font-medium text-slate-800">{v.name}</td>
                  <td className="px-6 py-4 text-slate-500">{v.category}</td>
                  <td className="px-6 py-4 text-xs font-mono text-slate-400">{v.gst}</td>
                  <td className="px-6 py-4 text-right font-bold text-slate-900">
                    {v.status === 'Paid' ? <span className="text-green-600 text-xs">Paid</span> : `₹${v.due.toLocaleString()}`}
                  </td>
                  <td className="px-6 py-4">
                    {v.status !== 'Paid' && (
                      <button 
                        onClick={() => payVendor(v.id)}
                        className="px-3 py-1.5 bg-indigo-600 text-white text-xs font-bold rounded shadow hover:bg-indigo-700 transition-all"
                      >
                        Pay Now
                      </button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

const PayrollView = ({ employees, onAddEmployee }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newEmp, setNewEmp] = useState({ name: '', role: '', salary: '', department: '' });
  const [payrollStatus, setPayrollStatus] = useState('pending'); // pending, processing, paid

  const handleAdd = (e) => {
    e.preventDefault();
    onAddEmployee({
      ...newEmp,
      id: Date.now(),
      status: 'Active',
      joinDate: new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' }),
      salary: Number(newEmp.salary)
    });
    setIsModalOpen(false);
    setNewEmp({ name: '', role: '', salary: '', department: '' });
  };

  const runPayroll = () => {
    setPayrollStatus('processing');
    setTimeout(() => setPayrollStatus('paid'), 2000);
  };

  const totalPayroll = employees.reduce((sum, e) => sum + e.salary, 0);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-100 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-lg font-bold text-slate-800">November 2025 Payroll</h2>
          <p className="text-slate-500 text-sm mt-1">
            Total Payout: <span className="font-bold text-slate-900">₹{totalPayroll.toLocaleString()}</span> • Employees: {employees.length}
          </p>
        </div>
        <div className="flex gap-4">
          {payrollStatus === 'pending' && (
            <button 
              onClick={runPayroll}
              className="px-6 py-2.5 bg-indigo-600 text-white text-sm font-bold rounded-lg hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200 flex items-center gap-2"
            >
              <IndianRupee size={18} /> Run Payroll
            </button>
          )}
          {payrollStatus === 'processing' && (
            <button disabled className="px-6 py-2.5 bg-indigo-100 text-indigo-700 text-sm font-bold rounded-lg flex items-center gap-2 cursor-wait">
               <span className="w-4 h-4 border-2 border-indigo-600 border-t-transparent rounded-full animate-spin"></span> Processing...
            </button>
          )}
          {payrollStatus === 'paid' && (
            <button disabled className="px-6 py-2.5 bg-green-100 text-green-700 text-sm font-bold rounded-lg flex items-center gap-2">
               <CheckCircle2 size={18} /> Paid Successfully
            </button>
          )}
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="p-6 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-semibold text-slate-800">Employee Directory</h3>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="text-indigo-600 hover:bg-indigo-50 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors"
          >
            + Add Employee
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-xs text-slate-500 uppercase">
              <tr>
                <th className="px-6 py-4 font-semibold">Employee</th>
                <th className="px-6 py-4 font-semibold">Role</th>
                <th className="px-6 py-4 font-semibold">Department</th>
                <th className="px-6 py-4 font-semibold">Status</th>
                <th className="px-6 py-4 font-semibold text-right">Salary (CTC)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm">
              {employees.map((emp) => (
                <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-xs">
                        {emp.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-medium text-slate-800">{emp.name}</p>
                        <p className="text-xs text-slate-400">Joined {emp.joinDate}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-slate-600">{emp.role}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-slate-100 text-slate-600 rounded text-xs font-medium">
                      {emp.department}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                     <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                       emp.status === 'Active' ? 'bg-green-50 text-green-700 border border-green-100' : 'bg-amber-50 text-amber-700 border border-amber-100'
                     }`}>
                      {emp.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-medium text-right text-slate-900">
                    ₹{emp.salary.toLocaleString()}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} title="Add Employee">
        <form onSubmit={handleAdd} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
            <input 
              required
              type="text" 
              className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
              value={newEmp.name}
              onChange={e => setNewEmp({...newEmp, name: e.target.value})}
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Role</label>
              <input 
                required
                type="text" 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                value={newEmp.role}
                onChange={e => setNewEmp({...newEmp, role: e.target.value})}
              />
            </div>
             <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Department</label>
              <select 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm bg-white"
                value={newEmp.department}
                onChange={e => setNewEmp({...newEmp, department: e.target.value})}
              >
                <option value="">Select...</option>
                <option value="Engineering">Engineering</option>
                <option value="Design">Design</option>
                <option value="Marketing">Marketing</option>
                <option value="HR">HR</option>
                <option value="Sales">Sales</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">Monthly Salary (CTC)</label>
             <input 
                required
                type="number" 
                className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 text-sm"
                placeholder="₹"
                value={newEmp.salary}
                onChange={e => setNewEmp({...newEmp, salary: e.target.value})}
              />
          </div>
          <div className="pt-4 flex justify-end gap-3">
             <button 
              type="button" 
              onClick={() => setIsModalOpen(false)}
              className="px-4 py-2 text-slate-600 hover:bg-slate-100 rounded-lg text-sm font-medium transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit" 
              className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors"
            >
              Add Employee
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

const SettingsView = () => {
  const [activeTab, setActiveTab] = useState('profile');

  const tabs = [
    { id: 'profile', label: 'Company Profile', icon: Building2 },
    { id: 'security', label: 'Security & Access', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <h2 className="text-xl font-bold text-slate-800">Settings</h2>
      
      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Sidebar */}
        <div className="w-full md:w-64 flex-shrink-0">
          <div className="bg-white rounded-xl shadow-sm border border-slate-100 overflow-hidden">
             {tabs.map(tab => (
               <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 p-4 text-sm font-medium transition-colors ${
                  activeTab === tab.id 
                    ? 'bg-indigo-50 text-indigo-600 border-l-4 border-indigo-600' 
                    : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900 border-l-4 border-transparent'
                }`}
               >
                 <tab.icon size={18} /> {tab.label}
               </button>
             ))}
             <div className="border-t border-slate-100 mt-2">
                <button className="w-full flex items-center gap-3 p-4 text-sm font-medium text-red-600 hover:bg-red-50 transition-colors">
                  <LogOut size={18} /> Sign Out
                </button>
             </div>
          </div>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-slate-100">
            
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <div>
                   <h3 className="text-lg font-semibold text-slate-800 mb-1">Company Details</h3>
                   <p className="text-sm text-slate-500">Manage your business information visible on invoices.</p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Company Name</label>
                    <input type="text" defaultValue="TechFlow Pvt Ltd" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">CIN / LLPIN</label>
                    <input type="text" defaultValue="U72900KA2023PTC123456" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50" readOnly />
                  </div>
                   <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-1">Registered Address</label>
                    <textarea defaultValue="#402, StartUp Hub, Koramangala, Bengaluru, Karnataka 560034" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm h-24" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">GSTIN</label>
                    <input type="text" defaultValue="29AAAAA0000A1Z5" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">PAN</label>
                    <input type="text" defaultValue="ABCDE1234F" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm bg-slate-50" readOnly />
                  </div>
                </div>
                <div className="pt-4 flex justify-end">
                   <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                     Save Changes
                   </button>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-6">
                <div>
                   <h3 className="text-lg font-semibold text-slate-800 mb-1">Security Settings</h3>
                   <p className="text-sm text-slate-500">Manage password and access controls.</p>
                </div>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 border border-slate-200 rounded-lg">
                    <div>
                      <h4 className="text-sm font-semibold text-slate-800">Two-Factor Authentication</h4>
                      <p className="text-xs text-slate-500 mt-1">Add an extra layer of security to your account.</p>
                    </div>
                    <div className="relative inline-flex h-6 w-11 items-center rounded-full bg-indigo-600 cursor-pointer">
                      <span className="inline-block h-4 w-4 transform translate-x-6 rounded-full bg-white transition" />
                    </div>
                  </div>
                  <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">
                     <h4 className="text-sm font-semibold text-slate-800 mb-3">Change Password</h4>
                     <div className="grid grid-cols-1 gap-3">
                       <input type="password" placeholder="Current Password" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                       <input type="password" placeholder="New Password" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                       <input type="password" placeholder="Confirm New Password" className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm" />
                       <button className="w-fit px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 mt-2">
                         Update Password
                       </button>
                     </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
               <div className="space-y-6">
                <div>
                   <h3 className="text-lg font-semibold text-slate-800 mb-1">Notification Preferences</h3>
                   <p className="text-sm text-slate-500">Choose what you want to be notified about.</p>
                </div>
                <div className="space-y-3">
                  {[
                    "Compliance Deadlines (Email)",
                    "New Invoice Received (Push)",
                    "Payroll Successfully Processed (Email + SMS)",
                    "Regulatory Updates from MCA/GST (Email)",
                    "Monthly Financial Reports (Email)"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <input type="checkbox" defaultChecked className="w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" />
                      <span className="text-sm text-slate-700">{item}</span>
                    </div>
                  ))}
                </div>
                <div className="pt-4 flex justify-end">
                   <button className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors">
                     Save Preferences
                   </button>
                </div>
              </div>
            )}

          </div>
        </div>
      </div>
    </div>
  );
};

const ExpertChat = ({ onClose }) => {
  const [selectedDept, setSelectedDept] = useState(null);

  const departments = [
    { id: 'consultant', name: 'Business Consultant', icon: Briefcase, color: 'bg-indigo-600', desc: 'Strategy & Growth queries' },
    { id: 'support', name: 'Customer Care', icon: Users, color: 'bg-pink-600', desc: 'Software issues or glitches' },
    { id: 'audit', name: 'Auditing Team', icon: FileCheck, color: 'bg-emerald-600', desc: 'Accounts & Tax Audits' },
  ];

  const handleSelect = (dept) => {
    setSelectedDept(dept);
  };

  return (
    <div className="fixed bottom-24 right-6 w-96 bg-white rounded-2xl shadow-2xl border border-slate-100 z-50 animate-in slide-in-from-bottom-10 duration-300 flex flex-col overflow-hidden h-[500px]">
      {/* Header */}
      <div className={`${selectedDept ? selectedDept.color : 'bg-slate-800'} p-4 flex justify-between items-center text-white transition-colors duration-300`}>
        <div className="flex items-center gap-3">
          {selectedDept && (
             <button onClick={() => setSelectedDept(null)} className="mr-1 hover:bg-white/20 p-1 rounded-full"><ChevronRight className="rotate-180" size={16}/></button>
          )}
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
            {selectedDept ? <selectedDept.icon size={20} /> : <MessageSquare size={20} />}
          </div>
          <div>
            <h3 className="font-semibold text-sm">{selectedDept ? selectedDept.name : 'Adherio Support'}</h3>
            <p className="text-xs opacity-80">{selectedDept ? 'Online' : 'Select a department'}</p>
          </div>
        </div>
        <button onClick={onClose} className="text-white/80 hover:text-white">
          <X size={20} />
        </button>
      </div>

      {/* Body */}
      <div className="flex-1 bg-slate-50 overflow-y-auto">
        {!selectedDept ? (
          <div className="p-4 space-y-3">
            <p className="text-sm text-slate-500 mb-2">How can we help you today?</p>
            {departments.map((dept) => (
              <button
                key={dept.id}
                onClick={() => handleSelect(dept)}
                className="w-full bg-white p-4 rounded-xl border border-slate-200 shadow-sm hover:border-indigo-300 hover:shadow-md transition-all flex items-center gap-4 text-left group"
              >
                <div className={`p-3 rounded-lg ${dept.color} text-white group-hover:scale-110 transition-transform`}>
                  <dept.icon size={20} />
                </div>
                <div>
                  <h4 className="font-semibold text-slate-800 text-sm">{dept.name}</h4>
                  <p className="text-xs text-slate-500">{dept.desc}</p>
                </div>
                <ChevronRight size={16} className="ml-auto text-slate-300 group-hover:text-indigo-500" />
              </button>
            ))}
          </div>
        ) : (
          <div className="h-full flex flex-col">
             <div className="flex-1 p-4 space-y-3 overflow-y-auto">
                <div className="flex gap-2">
                  <div className="bg-white p-3 rounded-lg rounded-tl-none text-sm text-slate-700 shadow-sm border border-slate-100 max-w-[85%]">
                    Hello! I'm from the {selectedDept.name}. How can I assist you with {selectedDept.desc.toLowerCase()} today?
                  </div>
                </div>
                {/* Mock user interaction could be added here if needed, but static for now or state based messages */}
             </div>
             <div className="p-3 bg-white border-t border-slate-100">
              <div className="relative">
                <input 
                  type="text" 
                  placeholder="Type your query..." 
                  className="w-full pl-4 pr-10 py-2 bg-slate-50 border border-slate-200 rounded-full text-sm focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
                />
                <button className="absolute right-2 top-1.5 p-1 bg-indigo-600 rounded-full text-white hover:bg-indigo-700">
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// --- Main App ---

const App = () => {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [showExpertChat, setShowExpertChat] = useState(false);
  const [transactions, setTransactions] = useState(INITIAL_TRANSACTIONS);
  const [employees, setEmployees] = useState(INITIAL_EMPLOYEES);

  // Responsive sidebar
  useEffect(() => {
    const handleResize = () => {
      setSidebarCollapsed(window.innerWidth < 1024);
    };
    window.addEventListener('resize', handleResize);
    handleResize();
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleAddTransaction = (newTx) => {
    setTransactions([newTx, ...transactions]);
  };

  const handleAddEmployee = (newEmp) => {
    setEmployees([...employees, newEmp]);
  };

  const NavItems = [
    { id: 'dashboard', label: 'Home', icon: LayoutDashboard },
    { id: 'incorporation', label: 'Incorporation', icon: Briefcase },
    { id: 'compliance', label: 'Compliance', icon: ShieldCheck },
    { id: 'bookkeeping', label: 'Bookkeeping', icon: Receipt },
    { id: 'payroll', label: 'Payroll', icon: Users },
    { id: 'equity', label: 'Equity / Cap Table', icon: PieChartIcon }, // New Module
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-slate-50 font-sans text-slate-900 overflow-hidden selection:bg-indigo-100 selection:text-indigo-700">
      
      {/* Sidebar */}
      <aside className={`bg-white border-r border-slate-200 flex flex-col transition-all duration-300 z-20 ${sidebarCollapsed ? 'w-20' : 'w-64'}`}>
        <div className="h-16 flex items-center px-6 border-b border-slate-50">
          <div className={`flex items-center gap-2 transition-all ${sidebarCollapsed ? 'justify-center w-full' : ''}`}>
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-indigo-200">A</div>
            {!sidebarCollapsed && <span className="font-bold text-xl tracking-tight text-slate-800">Adherio<span className="text-indigo-600">One</span></span>}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-6 px-3 space-y-1">
          {NavItems.map((item) => (
            <SidebarItem 
              key={item.id}
              icon={item.icon}
              label={item.label}
              isActive={activeTab === item.id}
              collapsed={sidebarCollapsed}
              onClick={() => setActiveTab(item.id)}
            />
          ))}
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden relative">
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 z-10">
          <div className="flex items-center gap-4">
             <button onClick={() => setSidebarCollapsed(!sidebarCollapsed)} className="lg:hidden p-2 text-slate-400 hover:bg-slate-50 rounded-lg"><Menu size={20} /></button>
             <h1 className="text-xl font-bold text-slate-800 capitalize">{NavItems.find(n => n.id === activeTab)?.label}</h1>
          </div>
          <div className="flex items-center gap-4">
             <div className="hidden md:flex items-center bg-slate-50 px-3 py-2 rounded-lg border border-slate-200 w-64">
              <Search size={16} className="text-slate-400 mr-2" />
              <input type="text" placeholder="Search..." className="bg-transparent text-sm border-none focus:outline-none w-full" />
            </div>
            <button className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium rounded-lg shadow-lg shadow-indigo-200 transition-all flex items-center gap-2">
              <Plus size={16} /> <span className="hidden sm:inline">New</span>
            </button>
          </div>
        </header>

        <div className="flex-1 overflow-y-auto p-6 md:p-8">
          <div className="max-w-6xl mx-auto">
            {activeTab === 'dashboard' && <DashboardView tasks={INITIAL_TASKS} />}
            {activeTab === 'equity' && <EquityView />}
            {activeTab === 'compliance' && <ComplianceView />}
            {activeTab === 'bookkeeping' && (
              <BookkeepingView 
                transactions={transactions} 
                onAddTransaction={handleAddTransaction} 
              />
            )}
            {activeTab === 'incorporation' && <IncorporationView />}
            {activeTab === 'payroll' && (
              <PayrollView 
                employees={employees} 
                onAddEmployee={handleAddEmployee} 
              />
            )}
            {activeTab === 'settings' && <SettingsView />}
          </div>
        </div>

        {/* Expert Chat */}
        <button onClick={() => setShowExpertChat(!showExpertChat)} className="fixed bottom-6 right-6 bg-indigo-600 text-white p-4 rounded-full shadow-xl hover:bg-indigo-700 transition-all z-50 flex items-center gap-2">
          <MessageSquare size={24} /> <span className="hidden group-hover:inline text-sm font-medium">Expert</span>
        </button>
        {showExpertChat && <ExpertChat onClose={() => setShowExpertChat(false)} />}
      </main>
    </div>
  );
};

export default App;