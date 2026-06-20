import React, { useState } from 'react';
import { 
  Search, 
  MapPin, 
  TrendingUp, 
  DollarSign, 
  Clock, 
  CheckCircle2, 
  XCircle, 
  RotateCcw,
  ChevronDown,
  ChevronUp,
  Briefcase,
  History,
  Trash2
} from 'lucide-react';
import { TaskItem, ColorPalette } from '../types';

interface TasksHistoryProps {
  tasks: TaskItem[];
  setTasks: React.Dispatch<React.SetStateAction<TaskItem[]>>;
  isLightTheme: boolean;
  currentPalette: ColorPalette;
  earnings: number;
  setEarnings: React.Dispatch<React.SetStateAction<number>>;
  setCompletedTaskCount: React.Dispatch<React.SetStateAction<number>>;
  onTaskSelect: (index: number) => void;
  onLocateOnMap: (id: string) => void;
}

export default function TasksHistory({
  tasks,
  setTasks,
  isLightTheme,
  currentPalette,
  earnings,
  setEarnings,
  setCompletedTaskCount,
  onTaskSelect,
  onLocateOnMap
}: TasksHistoryProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'completed' | 'declined'>('all');
  const [expandedTaskId, setExpandedTaskId] = useState<string | null>(null);

  // Filter for completed or declined tasks (the historical once)
  const historyTasks = tasks.filter(t => t.status === 'completed' || t.status === 'declined');

  const filteredHistory = historyTasks.filter(t => {
    const query = searchTerm.toLowerCase();
    const matchesSearch = 
      t.id.toLowerCase().includes(query) ||
      t.itemName.toLowerCase().includes(query) ||
      t.shopName.toLowerCase().includes(query) ||
      t.recipientName.toLowerCase().includes(query);

    const matchesStatus = 
      statusFilter === 'all' || 
      (statusFilter === 'completed' && t.status === 'completed') ||
      (statusFilter === 'declined' && t.status === 'declined');

    return matchesSearch && matchesStatus;
  });

  // Calculate metrics
  const completedHistory = historyTasks.filter(t => t.status === 'completed');
  const declinedHistory = historyTasks.filter(t => t.status === 'declined');
  const totalPayout = completedHistory.reduce((sum, t) => sum + t.reward, 0);

  const handleRestore = (id: string, wasCompleted: boolean, reward: number) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'pending' } : t));
    if (wasCompleted) {
      setEarnings(prev => Math.max(0, prev - reward));
      setCompletedTaskCount(prev => Math.max(0, prev - 1));
    }
  };

  const handleClearHistory = () => {
    if (window.confirm("Are you sure you want to restore all completed and declined runs back to the dispatch pool?")) {
      // Restore all completed & declined tasks
      tasks.forEach(t => {
        if (t.status === 'completed' || t.status === 'declined') {
          handleRestore(t.id, t.status === 'completed', t.reward);
        }
      });
    }
  };

  const toggleExpand = (id: string) => {
    setExpandedTaskId(prev => prev === id ? null : id);
  };

  return (
    <div className="text-left font-sans flex flex-col h-full">
      {/* 1. Header Banner */}
      <div className="flex items-center justify-between mb-3 shrink-0">
        <div className="flex items-center gap-1.5 text-emerald-400">
          <History size={14} className="text-emerald-400 animate-pulse" />
          <span className="text-[10px] font-mono uppercase tracking-widest font-bold">SYSTEM AUDIT LOGS</span>
        </div>
        {historyTasks.length > 0 && (
          <button 
            onClick={handleClearHistory}
            className="text-[8.5px] font-semibold text-rose-450 hover:text-rose-400 font-mono flex items-center gap-1 bg-red-950/20 px-2 py-1 rounded border border-red-950/40"
          >
            <Trash2 size={10} />
            <span>Reset History</span>
          </button>
        )}
      </div>

      {/* 2. Micro Stats Box */}
      <div className="grid grid-cols-3 gap-2 mb-3 shrink-0">
        <div className="bg-slate-950/50 p-2 rounded-xl border border-emerald-950/30 flex flex-col justify-center min-h-[52px]">
          <span className="text-[7.5px] text-slate-500 font-mono uppercase block">Success</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xs font-black font-mono text-emerald-400">{completedHistory.length}</span>
            <span className="text-[8px] text-slate-500">runs</span>
          </div>
        </div>

        <div className="bg-slate-950/50 p-2 rounded-xl border border-emerald-950/30 flex flex-col justify-center min-h-[52px]">
          <span className="text-[7.5px] text-slate-500 font-mono uppercase block">Bypassed</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xs font-black font-mono text-red-400">{declinedHistory.length}</span>
            <span className="text-[8px] text-slate-500">runs</span>
          </div>
        </div>

        <div className="bg-slate-950/50 p-2 rounded-xl border border-emerald-950/30 flex flex-col justify-center min-h-[52px]">
          <span className="text-[7.5px] text-slate-500 font-mono uppercase block">payout</span>
          <div className="flex items-baseline gap-1 mt-0.5">
            <span className="text-xs font-black font-mono text-emerald-350">₹{totalPayout.toFixed(1)}</span>
            <span className="text-[8px] text-slate-500">sec</span>
          </div>
        </div>
      </div>

      {/* 3. Search & Filters */}
      <div className="flex gap-1.5 mb-3 shrink-0">
        <div className="relative flex-1">
          <Search size={11} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search history ID, item, buyer..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full text-[9.5px] pl-7 pr-2 py-1.5 rounded-lg border outline-none font-sans bg-[#101413] border-emerald-955/40 text-slate-200 focus:border-emerald-700/80"
          />
        </div>

        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as any)}
          className="text-[9.5px] px-2 py-1 rounded-lg border outline-none font-mono bg-slate-950 border-emerald-955/40 text-emerald-400 shrink-0"
        >
          <option value="all">All Runs</option>
          <option value="completed">Success Only</option>
          <option value="declined">Decline Only</option>
        </select>
      </div>

      {/* 4. Scrollable History List */}
      <div className="flex-1 overflow-y-auto space-y-2 pr-0.5 min-h-[220px]">
        {filteredHistory.length === 0 ? (
          <div className="text-center p-8 text-[10px] text-slate-500 italic border border-dashed border-emerald-900/10 rounded-xl">
            {historyTasks.length === 0 
              ? "Historical registry is empty. Work on accepted tasks on the Radar to register history records here."
              : "No logs found matching search criteria."
            }
          </div>
        ) : (
          filteredHistory.map((task) => {
            const isCompleted = task.status === 'completed';
            const isExpanded = expandedTaskId === task.id;

            return (
              <div 
                key={task.id}
                className={`rounded-xl border transition-all duration-300 p-2.5 relative overflow-hidden flex flex-col ${
                  isCompleted 
                    ? 'border-emerald-950/20 bg-[#09100c]/85 hover:bg-[#0c1611]/90' 
                    : 'border-red-950/20 bg-[#160b0b]/85 hover:bg-[#1f0f0f]/90'
                }`}
              >
                {/* Diagonal stamp indicators inside the card */}
                <div className="absolute right-12 top-1.5 pointer-events-none select-none opacity-45">
                  <span className={`text-[7px] font-mono tracking-widest font-black uppercase inline-block border px-1 py-0.2 rounded rotate-6 ${
                    isCompleted 
                      ? 'border-emerald-500/20 text-emerald-500/30' 
                      : 'border-red-500/20 text-red-500/30'
                  }`}>
                    {isCompleted ? 'PAID' : 'DECLINED'}
                  </span>
                </div>

                {/* Top Info row */}
                <div className="flex justify-between items-start cursor-pointer" onClick={() => toggleExpand(task.id)}>
                  <div className="min-w-0 pr-4">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[8px] bg-slate-900 text-slate-350 px-1 py-0.2 rounded font-mono font-bold shrink-0">
                        {task.id}
                      </span>
                      <span className={`text-[7px] px-1 rounded font-mono font-bold uppercase shrink-0 ${
                        isCompleted ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'
                      }`}>
                        {isCompleted ? 'SUCCESS' : 'BYPASSED'}
                      </span>
                    </div>
                    <h4 className="text-[10px] font-extrabold tracking-tight mt-1 text-slate-200 truncate">
                      {task.itemName}
                    </h4>
                    <p className="text-[8.5px] text-slate-400 truncate mt-0.5 font-mono">
                      {task.shopName} ➔ {task.recipientName}
                    </p>
                  </div>

                  <div className="text-right shrink-0">
                    <span className={`text-[10.5px] font-black block font-mono ${
                      isCompleted ? 'text-emerald-400' : 'text-slate-500 line-through'
                    }`}>
                      +₹{task.reward.toFixed(2)}
                    </span>
                    <button className="text-slate-500 hover:text-white transition p-0.5 mt-0.5">
                      {isExpanded ? <ChevronUp size={11} /> : <ChevronDown size={11} />}
                    </button>
                  </div>
                </div>

                {/* Expanded Details section */}
                {isExpanded && (
                  <div className="mt-2 pt-2 border-t border-dashed border-slate-700/20 space-y-1.5 text-[8.5px] text-slate-350 font-mono">
                    <p><span className="text-slate-550">Category:</span> {task.category}</p>
                    <p><span className="text-slate-550">Origin:</span> {task.shopLocation}</p>
                    <p><span className="text-slate-550">Drop House:</span> {task.deliveryLocation}</p>
                    <p><span className="text-slate-550 font-bold">Cargo Valuation:</span> ₹{task.packageAmount.toFixed(2)}</p>
                    <p className="text-[8px] italic opacity-85 text-slate-400">"{task.itemDescription}"</p>

                    {/* Actions panel */}
                    <div className="flex gap-1.5 pt-2 border-t border-slate-700/10 mt-2">
                      <button
                        onClick={() => onLocateOnMap(task.id)}
                        className="flex-1 bg-emerald-950/30 hover:bg-emerald-950/50 border border-emerald-800/20 text-emerald-400 text-[8px] font-bold py-1 px-1.5 rounded transition flex items-center justify-center gap-1 cursor-pointer"
                        title="Locate coordinates on the Live Radar Map"
                      >
                        <MapPin size={9} />
                        <span>Locate on Map</span>
                      </button>

                      <button
                        onClick={() => handleRestore(task.id, isCompleted, task.reward)}
                        className="flex-1 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-350 text-[8px] font-bold py-1 px-1.5 rounded transition flex items-center justify-center gap-1 cursor-pointer"
                        title="Resubmit this task back onto the active run offerings pool"
                      >
                        <RotateCcw size={9} />
                        <span>Restore Offer</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            );
          })
        )}
      </div>
    </div>
  );
}
