/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Compass,
  CheckCircle2,
  XCircle,
  Truck,
  RotateCcw,
  Settings,
  Sliders,
  ShoppingBag,
  MapPin,
  History,
  User,
  Check,
  Navigation
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { DesignTheme, ColorPalette, TaskItem } from './types';
import TasksHistory from './components/TasksHistory';
import Profile from './components/Profile';

// Pre-configured elegant themes
const THEME_PRESETS: DesignTheme[] = [
  {
    id: 'deep-hunter',
    name: 'Deep Hunter Forest',
    description: 'The signature dark forest green with muted organic slate card components from the SPACron design aesthetic.',
    palette: {
      primary: '#1d3e2f',
      secondary: '#3a5f4e',
      bgStart: '#121F1C',
      bgEnd: '#090D0C',
      cardBg: '#D9DCDA',
      cardBorder: '#C8CCC9',
      textColor: '#192C24',
      mutedText: '#4D5F54',
      buttonBg: '#2E4C3D',
      buttonActiveBg: '#1D3529',
      buttonText: '#FFFFFF',
    }
  },
  {
    id: 'nordic-sage',
    name: 'Nordic Sage (Light Mode)',
    description: 'A sophisticated, high-contrast light utility theme using soft birchwood cream and fresh moss accents.',
    palette: {
      primary: '#2B4237',
      secondary: '#4A6B5D',
      bgStart: '#F3F6F4',
      bgEnd: '#E4ECE8',
      cardBg: '#FFFFFF',
      cardBorder: '#D8E2DD',
      textColor: '#1D2A23',
      mutedText: '#5A6E63',
      buttonBg: '#2B4237',
      buttonActiveBg: '#1D2F26',
      buttonText: '#FFFFFF',
    }
  },
  {
    id: 'slate-tech',
    name: 'Cyber Graphite Matrix',
    description: 'A dark digital engineering look with sharp tech boundaries, glowing borders, and intense neon mint hints.',
    palette: {
      primary: '#0B1A13',
      secondary: '#1A3326',
      bgStart: '#080E0B',
      bgEnd: '#030504',
      cardBg: '#131A17',
      cardBorder: '#23392E',
      textColor: '#91E0B9',
      mutedText: '#547B67',
      buttonBg: '#1D3E2F',
      buttonActiveBg: '#285D45',
      buttonText: '#A1EFCA',
    }
  }
];

// Tactical predefined options to inject
const TASK_PRESETS = [
  {
    itemName: 'Organic Lavender Scented Candles',
    itemDescription: 'Triple-wicked soy wax candles. Heat sensitive packaging. Keep vertical.',
    quantity: 4,
    category: 'Home & Wellness',
    shopName: 'Sage & Scent Apothecary',
    shopLocation: 'Suite C-1, Mill Road Creekside',
    recipientName: 'Sarah Jenkins',
    deliveryLocation: 'Apartment 4B, Willow Pines Residences',
    reward: 18.25,
    packageAmount: 85.00,
    coordinates: { shopX: 30, shopY: 70, deliveryX: 80, deliveryY: 45 },
    estMinutes: 14
  },
  {
    itemName: 'Mechanical Solder Paste & Wire',
    itemDescription: 'Lead-free rosin core electronics solder solder wire. Industrial storage vial.',
    quantity: 1,
    category: 'Hardware & Tech',
    shopName: 'Silicon Hardware Outlet',
    shopLocation: 'Plot 104, Foundry district',
    recipientName: 'Abhishek Dev',
    deliveryLocation: 'Engineering lab, SPACron HQ',
    reward: 22.50,
    packageAmount: 120.00,
    coordinates: { shopX: 10, shopY: 20, deliveryX: 65, deliveryY: 85 },
    estMinutes: 18
  },
  {
    itemName: 'Gourmet Sourdough Loaves',
    itemDescription: 'Freshly baked unbleached flour organic sourdough bread. Fragile breathable bag.',
    quantity: 2,
    category: 'Artisanal Bakery',
    shopName: 'Earth & Oven Bakery',
    shopLocation: 'Plot 4, Countryside Market Trail',
    recipientName: 'Elena Rostova',
    deliveryLocation: 'Resort Cabin 4, Lakeview Ridges',
    reward: 14.50,
    packageAmount: 35.00,
    coordinates: { shopX: 60, shopY: 15, deliveryX: 15, deliveryY: 75 },
    estMinutes: 12
  }
];

// Initial predefined tasks
const INITIAL_TASKS: TaskItem[] = [
  {
   id: 'TASK-001',
    itemName:'Maggi',
    itemDescription:'Handle with care to avoid crushing',
    quantity: 2,
    category: 'Grocery',
    shopName: 'Super market',
    shopLocation: 'ITER road',
    recipientName: 'Ankita Singh',
    deliveryLocation: 'ITER College LH-2',
    reward: 10.00,
    packageAmount: 25.00,
    status: 'pending',
    coordinates: { shopX: 25, shopY: 35, deliveryX: 75, deliveryY: 70 },
    estMinutes: 10
  },
  {
    id: 'TASK-002',
    itemName: 'UPEM Assigment copy',
    itemDescription: 'Handle with care ',
    quantity: 1,
    category: 'Documents',
    shopName: 'Gaytri Shop',
    shopLocation: ' ITER road',
    recipientName: 'Jibitesh Mishra',
    deliveryLocation: 'ITER College BH 6',
    reward: 20.00,
    packageAmount: 65.00,
    status: 'pending',
    coordinates: { shopX: 80, shopY: 20, deliveryX: 30, deliveryY: 80 },
    estMinutes: 15
  },
  {
    id: 'TASK-003',
    itemName: 'Fruit Juice',
    itemDescription: 'Keep upright and chilled',
    quantity: 1,
    category: 'Beverage',
    shopName: 'GreenLeaf Grocers',
    shopLocation: 'Market Street Plaza',
    recipientName: 'Abhishek Singh',
    deliveryLocation: 'ITER College bh 12',
    reward: 15.00,
    packageAmount: 45.00,
    status: 'pending',
    coordinates: { shopX: 15, shopY: 65, deliveryX: 85, deliveryY: 25 },
    estMinutes: 20
  }
];

export default function App() {
  const [selectedPreset, setSelectedPreset] = useState<DesignTheme>(THEME_PRESETS[0]);
  const [noiseOpacity, setNoiseOpacity] = useState<number>(0.03);
  const [hasTechGrid, setHasTechGrid] = useState<boolean>(true);
  
  const [isCustomStyleMode, setIsCustomStyleMode] = useState<boolean>(false);
  const [customBgStart, setCustomBgStart] = useState<string>('#121F1C');
  const [customBgEnd, setCustomBgEnd] = useState<string>('#090D0C');
  const [customHeader, setCustomHeader] = useState<string>('#3a5f4e');
  const [customCard, setCustomCard] = useState<string>('#D9DCDA');
  const [customCardText, setCustomCardText] = useState<string>('#192C24');

  const [tasks, setTasks] = useState<TaskItem[]>(INITIAL_TASKS);
  const [selectedTaskIndex, setSelectedTaskIndex] = useState<number>(0);
  const [activeTaskID, setActiveTaskID] = useState<string | null>(null);
  const [earnings, setEarnings] = useState<number>(142.00);
  const [completedTaskCount, setCompletedTaskCount] = useState<number>(4);
  const [activeTab, setActiveTab] = useState<'radar' | 'history' | 'profile'>('radar');
  const [showSettingsApp, setShowSettingsApp] = useState<boolean>(false);

  const [profile] = useState({
    name: 'Abhishek Singh',
    phone: '+86088365288',
    avatarSeed: 'abhishek'
  });

  const [showCustomForm, setShowCustomForm] = useState<boolean>(false);
  const [newValItem, setNewValItem] = useState<string>('Artisan Espresso Beans (Single-Origin)');
  const [newValDesc, setNewValDesc] = useState<string>('Fragile roasted light forest roast. Keep dry.');
  const [newValQty, setNewValQty] = useState<number>(5);
  const [newValCategory, setNewValCategory] = useState<string>('Beverage / Cafe');
  const [newValShop, setNewValShop] = useState<string>('Blackwood Coffee Roasters');
  const [newValShopLoc, setNewValShopLoc] = useState<string>('Gravel Road Plot 3, Harbor Piers');
  const [newValDeliveryLoc, setNewValDeliveryLoc] = useState<string>('West Side Marina Slip-18');
  const [newValReward, setNewValReward] = useState<number>(19.55);
  const [newValValue, setNewValValue] = useState<number>(75.00);

  const [simulatedProgress, setSimulatedProgress] = useState<number>(0);

  useEffect(() => {
    if (!isCustomStyleMode) {
      setCustomBgStart(selectedPreset.palette.bgStart);
      setCustomBgEnd(selectedPreset.palette.bgEnd);
      setCustomHeader(selectedPreset.palette.secondary);
      setCustomCard(selectedPreset.palette.cardBg);
      setCustomCardText(selectedPreset.palette.textColor);
    }
  }, [selectedPreset, isCustomStyleMode]);

  // Derived palettes
  const currentPalette: ColorPalette = {
    primary: isCustomStyleMode ? '#10221A' : selectedPreset.palette.primary,
    secondary: isCustomStyleMode ? customHeader : selectedPreset.palette.secondary,
    bgStart: isCustomStyleMode ? customBgStart : selectedPreset.palette.bgStart,
    bgEnd: isCustomStyleMode ? customBgEnd : selectedPreset.palette.bgEnd,
    cardBg: isCustomStyleMode ? customCard : selectedPreset.palette.cardBg,
    cardBorder: isCustomStyleMode ? `${customCard}CC` : selectedPreset.palette.cardBorder,
    textColor: isCustomStyleMode ? customCardText : selectedPreset.palette.textColor,
    mutedText: isCustomStyleMode ? `${customCardText}B0` : selectedPreset.palette.mutedText,
    buttonBg: isCustomStyleMode ? '#1C3127' : selectedPreset.palette.buttonBg,
    buttonActiveBg: isCustomStyleMode ? '#102019' : selectedPreset.palette.buttonActiveBg,
    buttonText: isCustomStyleMode ? '#FFFFFF' : selectedPreset.palette.buttonText,
  };

  const isLightTheme = !isCustomStyleMode 
    ? (selectedPreset.id === 'nordic-sage') 
    : (customBgStart.toUpperCase() === '#F3F6F4' || customCard.toUpperCase() === '#FFFFFF');

  // Trigger injecting presets
  const injectPresetTask = (idx: number) => {
    const preset = TASK_PRESETS[idx];
    const newId = `TSK-${Math.floor(100 + Math.random() * 900)}`;
    const newTask: TaskItem = {
      id: newId,
      itemName: preset.itemName,
      itemDescription: preset.itemDescription,
      quantity: preset.quantity,
      category: preset.category,
      shopName: preset.shopName,
      shopLocation: preset.shopLocation,
      recipientName: preset.recipientName,
      deliveryLocation: preset.deliveryLocation,
      reward: preset.reward,
      packageAmount: preset.packageAmount,
      status: 'pending',
      coordinates: preset.coordinates,
      estMinutes: preset.estMinutes
    };

    setTasks(prev => [newTask, ...prev]);
    setSelectedTaskIndex(0);
    setSimulatedProgress(0);
    setActiveTaskID(null);
  };

  // Trigger injecting custom form task
  const injectCustomTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newValItem || !newValShop) return;

    const newTask: TaskItem = {
      id: `TASK-0${tasks.length + 1}`,
      itemName: newValItem,
      itemDescription: newValDesc,
      quantity: newValQty,
      category: newValCategory,
      shopName: newValShop,
      shopLocation: newValShopLoc,
      recipientName: 'Abhishek Singh (Subscriber)',
      deliveryLocation: newValDeliveryLoc,
      reward: newValReward,
      packageAmount: newValValue,
      status: 'pending',
      coordinates: {
        shopX: Math.floor(Math.random() * 50) + 15,
        shopY: Math.floor(Math.random() * 40) + 15,
        deliveryX: Math.floor(Math.random() * 40) + 50,
        deliveryY: Math.floor(Math.random() * 40) + 40
      },
      estMinutes: Math.floor(Math.random() * 20) + 15
    };

    setTasks([newTask, ...tasks]);
    setSelectedTaskIndex(0);
    setSimulatedProgress(0);
    setActiveTaskID(null);
  };

  const handleAcceptTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'accepted' } : t));
    setActiveTaskID(id);
    setSimulatedProgress(0);
  };

  const handleDeclineTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'declined' } : t));
    const nextPending = tasks.findIndex(t => t.id !== id && t.status === 'pending');
    if (nextPending !== -1) {
      setSelectedTaskIndex(nextPending);
    }
  };

  const handleProgressTask = (task: TaskItem) => {
    if (task.status === 'accepted') {
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'picked_up' } : t));
      setSimulatedProgress(40);
    } else if (task.status === 'picked_up') {
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'in_transit' } : t));
      setSimulatedProgress(70);
    } else if (task.status === 'in_transit') {
      setTasks(prev => prev.map(t => t.id === task.id ? { ...t, status: 'completed' } : t));
      setSimulatedProgress(100);
      setEarnings(prev => prev + task.reward);
      setCompletedTaskCount(prev => prev + 1);
      setActiveTaskID(null);
    }
  };

  const handleRestartTask = (id: string) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, status: 'pending' } : t));
    setSimulatedProgress(0);
    setActiveTaskID(null);
  };

  const activeTask = tasks[selectedTaskIndex] || tasks[0];

  const getSimulatedGpsPosition = (task: TaskItem) => {
    if (task.status === 'pending' || task.status === 'declined') {
      return { x: task.coordinates.shopX, y: task.coordinates.shopY };
    }
    const ratio = simulatedProgress / 100;
    const diffX = task.coordinates.deliveryX - task.coordinates.shopX;
    const diffY = task.coordinates.deliveryY - task.coordinates.shopY;
    return {
      x: task.coordinates.shopX + (diffX * ratio),
      y: task.coordinates.shopY + (diffY * ratio)
    };
  };

  const gpsPos = activeTask ? getSimulatedGpsPosition(activeTask) : { x: 50, y: 50 };

  return (
    <div className={`min-h-screen w-full flex flex-col justify-center items-center font-sans relative overflow-x-hidden transition-all duration-300 selection:bg-emerald-800 selection:text-white p-0 sm:p-4 ${isLightTheme ? 'bg-stone-100 text-slate-800' : 'bg-[#030504] text-slate-105'}`}>
      
      {/* Background soft design blooms */}
      <div className="absolute top-1/4 left-1/4 w-80 h-80 bg-emerald-500/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-[#1a4a35]/5 blur-3xl pointer-events-none rounded-full" />

      {/* Center Simulated Smartphone viewport framing the real application */}
      <main 
        id="app-screen" 
        className="w-full sm:w-[375px] max-w-[375px] h-screen sm:h-[667px] max-h-screen sm:max-h-[667px] sm:rounded-[24px] border border-transparent sm:border-emerald-900/30 bg-[#050807] shadow-2xl relative overflow-hidden flex flex-col"
        style={{
          background: `linear-gradient(180deg, ${currentPalette.bgStart} 0%, ${currentPalette.bgEnd} 100%)`
        }}
      >
        
        {/* Fine-film texture grain overlay */}
        <div 
          className="absolute inset-0 noise-overlay pointer-events-none z-10 opacity-70"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='${noiseOpacity * 2.8}'/%3E%3C/svg%3E")`
          }}
        />

        {/* Symmetry alignment blueprint mesh */}
        {hasTechGrid && (
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none z-10 opacity-40" />
        )}

        {/* High fidelity status tracking clock and antenna metrics */}
        <div className="absolute top-2.5 inset-x-0 flex items-center justify-between px-6 text-[10px] font-bold tracking-tight z-40 pointer-events-none" style={{ color: isLightTheme ? '#2B4237' : '#91E0B9' }}>
          <span>9:41 AM</span>
          <div className="flex items-center gap-1.5 opacity-90">
            <Compass size={10} className="animate-spin-slow text-emerald-400" />
            <span className="font-mono text-[9px] tracking-wide">5G</span>
            <div className="w-5.5 h-3 rounded-sm border flex items-center p-[1px]" style={{ borderColor: isLightTheme ? '#2B4237' : '#91E0B9' }}>
              <div className="w-3.5 h-full rounded-2xs" style={{ backgroundColor: isLightTheme ? '#2B4237' : '#10B981' }} />
            </div>
          </div>
        </div>

        {/* Main interactive application core view nested inside */}
        <div className="flex-1 w-full flex flex-col pt-8 relative z-20 overflow-hidden">
          
           {/* Header dashboard navbar */}
          {activeTab !== 'profile' && (
            <div 
              className="px-4.5 pt-4 pb-3.5 shrink-0 shadow-md relative overflow-hidden rounded-b-2xl border-b border-emerald-900/10"
              style={{
                background: `linear-gradient(180deg, ${currentPalette.secondary} 0%, ${currentPalette.primary} 100%)`
              }}
            >
              {/* Top row - identity credentials & custom configurations */}
              <div className="flex items-center justify-between mb-2 z-10 relative">
                <div 
                  onClick={() => {
                    setActiveTab('profile');
                    setShowSettingsApp(false);
                  }}
                  className="flex items-center gap-2 cursor-pointer hover:opacity-90 active:scale-[0.98] transition-all"
                >
                  <div className="h-7 w-7 rounded-full bg-emerald-950/50 flex items-center justify-center border border-emerald-700/30 text-emerald-300">
                    <User size={13} />
                  </div>
                  <div className="text-left">
                    <span className="text-[9px] text-[#A8C7B9] block uppercase font-mono tracking-wide leading-none">{profile.name}</span>
                    <span className="text-[11px] font-extrabold text-white font-display">Active Agent</span>
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  <div className="text-right mr-1">
                    <span className="text-[8px] text-[#A8C7B9] block font-mono">EARNINGS</span>
                    <strong className="text-emerald-300 text-xs font-mono font-bold">₹{earnings.toFixed(2)}</strong>
                  </div>

                  <button
                    onClick={() => setShowSettingsApp(!showSettingsApp)}
                    className={`p-2 rounded-xl border transition-all cursor-pointer ${
                      showSettingsApp 
                        ? 'bg-emerald-300/20 text-emerald-305 border-emerald-400' 
                        : 'bg-emerald-950/60 border border-emerald-800/40 text-emerald-400 hover:text-white'
                    }`}
                    title="Layout, Theme and Task Customizations"
                  >
                    <Settings size={14} className={showSettingsApp ? "animate-spin-slow text-amber-305" : ""} />
                  </button>
                </div>
              </div>

              {/* Middle logo tag */}
              <div className="flex items-center justify-between pb-1 relative z-10">
                <span className="text-[10px] font-mono tracking-widest text-[#A8C7B9] uppercase font-bold">SPACRON PRO RUN</span>
                <span className="text-[9px] font-bold text-teal-400 font-mono tracking-tighter bg-emerald-950/30 px-1.5 py-0.2 rounded border border-emerald-900/50">ACTIVE SYNC</span>
              </div>

              {/* Switch view screen segment buttons */}
              <div className="flex p-0.5 rounded-xl bg-black/30 border border-emerald-950/20 mt-1 relative z-10">
                <button
                  onClick={() => {
                    setActiveTab('radar');
                    setShowSettingsApp(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                    activeTab === 'radar'
                      ? 'bg-emerald-800 text-white shadow font-extrabold border border-emerald-700/50'
                      : 'text-[#A8C7B9] hover:text-white'
                  }`}
                >
                  <Compass size={11} className={activeTab === 'radar' ? "animate-spin-slow" : ""} />
                  <span>Radar Live Map</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab('history');
                    setShowSettingsApp(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                    activeTab === 'history'
                      ? 'bg-emerald-800 text-white shadow font-extrabold border border-emerald-700/50'
                      : 'text-[#A8C7B9] hover:text-white'
                  }`}
                >
                  <History size={11} className={activeTab === 'history' ? "animate-pulse" : ""} />
                  <span>Tasks History</span>
                </button>
                <button
                  onClick={() => {
                    setActiveTab('profile');
                    setShowSettingsApp(false);
                  }}
                  className={`flex-1 flex items-center justify-center gap-1.5 py-1.5 rounded-lg text-[10.5px] font-bold transition-all cursor-pointer ${
                    activeTab === 'profile'
                      ? 'bg-emerald-800 text-white shadow font-extrabold border border-emerald-700/50'
                      : 'text-[#A8C7B9] hover:text-white'
                  }`}
                >
                  <User size={11} className={activeTab === 'profile' ? "scale-110 text-emerald-350" : ""} />
                  <span>Profile</span>
                </button>
              </div>
            </div>
          )}

          {/* Interactive display output screen view */}
          <div className="flex-1 overflow-y-auto pb-24 relative">
            
            {/* Slide down Customizer settings sheet */}
            <AnimatePresence>
              {showSettingsApp && (
                <motion.div
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.22, ease: 'easeOut' }}
                  className="absolute inset-x-0 top-0 bottom-0 bg-slate-950/95 z-35 flex flex-col p-4 overflow-y-auto backdrop-blur-md border-t border-emerald-900/10 text-left"
                >
                  <div className="flex items-center justify-between pb-2 border-b border-emerald-950/40 mb-3">
                    <div className="flex items-center gap-1.5">
                      <Sliders size={13} className="text-emerald-400" />
                      <span className="text-[10px] font-bold uppercase tracking-wider text-slate-300 font-display">System Controls & Injections</span>
                    </div>
                    <button 
                      onClick={() => setShowSettingsApp(false)}
                      className="text-[9px] font-mono text-emerald-400 bg-emerald-950/50 border border-emerald-900 px-2 py-0.5 rounded cursor-pointer hover:bg-emerald-950"
                    >
                      Close ✕
                    </button>
                  </div>

                  <div className="space-y-4">
                    {/* Preset themes option buttons */}
                    <div>
                      <label className="block text-[8.5px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">Custom Layout Shading Skins</label>
                      <div className="grid grid-cols-1 gap-1.5">
                        {THEME_PRESETS.map((p) => (
                          <button
                            key={p.id}
                            onClick={() => {
                              setSelectedPreset(p);
                              setIsCustomStyleMode(false);
                            }}
                            className={`w-full text-left p-2.5 rounded-lg border transition-all cursor-pointer relative ${
                              selectedPreset.id === p.id && !isCustomStyleMode
                                ? 'bg-emerald-900/10 border-emerald-500/60 shadow-lg'
                                : 'bg-[#0a0f0d] border-emerald-950/40 hover:bg-[#121c17]'
                            }`}
                          >
                            <div className="flex items-center gap-2">
                              <div className="flex flex-col shrink-0 h-5 w-5 rounded overflow-hidden border border-slate-700/50">
                                <div className="flex-1" style={{ backgroundColor: p.palette.bgStart }} />
                                <div className="h-1 flex flex-row">
                                  <div className="flex-1" style={{ backgroundColor: p.palette.secondary }} />
                                  <div className="flex-1" style={{ backgroundColor: p.palette.cardBg }} />
                                </div>
                              </div>
                              <div>
                                <span className="text-[10px] font-bold block text-white leading-tight">
                                  {p.name}
                                </span>
                                <span className="text-[8px] text-slate-400 block line-clamp-1">{p.description}</span>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Micro controls inside Settings sheet */}
                    <div className="p-2.5 rounded-lg bg-[#0a0f0d] border border-emerald-950/40 space-y-3">
                      <div>
                        <div className="flex justify-between text-[9px] mb-1">
                          <span className="text-slate-300 font-medium">Analog Grain Overlay</span>
                          <span className="text-[8.5px] font-mono text-slate-500">{(noiseOpacity * 100).toFixed(0)}%</span>
                        </div>
                        <input
                          type="range"
                          min="0"
                          max="0.12"
                          step="0.01"
                          value={noiseOpacity}
                          onChange={(e) => setNoiseOpacity(parseFloat(e.target.value))}
                          className="w-full h-1 bg-slate-950 accent-emerald-500 rounded cursor-pointer"
                        />
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-[9.5px] text-slate-350 font-medium">Symmetry Alignment Lines</span>
                        <input
                          type="checkbox"
                          checked={hasTechGrid}
                          onChange={(e) => setHasTechGrid(e.target.checked)}
                          className="w-3.5 h-3.5 rounded bg-slate-950 border-emerald-900 accent-emerald-500 cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* Injector presets inside drawer */}
                    <div>
                      <label className="block text-[8.5px] font-bold uppercase tracking-wider text-slate-400 mb-2 font-mono">Spawn Predefined Cargo Runs</label>
                      <div className="space-y-1.5">
                        {TASK_PRESETS.map((p, idx) => (
                          <button
                            key={idx}
                            onClick={() => {
                              injectPresetTask(idx);
                              setShowSettingsApp(false);
                            }}
                            className="w-full text-left p-2 rounded-lg border bg-[#0a0f0d] border-emerald-950/50 hover:bg-[#121c17] transition-all cursor-pointer flex justify-between items-center"
                          >
                            <div className="min-w-0">
                              <span className="bg-emerald-500/10 text-emerald-400 text-[7px] px-1 py-0.2 rounded font-mono font-bold uppercase mr-1.5 shrink-0 select-none">{p.category}</span>
                              <span className="text-[9px] font-extrabold text-white truncate inline-block align-middle max-w-[180px]">{p.itemName}</span>
                            </div>
                            <span className="font-extrabold text-emerald-400 font-mono text-[9px] shrink-0">+₹{p.reward.toFixed(2)}</span>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Custom injector task manual formulation builder */}
                    <div className="border-t border-emerald-950/40 pt-2 shadow-sm">
                      <button
                        onClick={() => setShowCustomForm(!showCustomForm)}
                        className="w-full flex items-center justify-between text-[9.5px] font-bold text-emerald-450 hover:text-emerald-350"
                      >
                        <span>➕ Manual Custom Payload Formulator</span>
                        <span>{showCustomForm ? '▼' : '▶'}</span>
                      </button>

                      {showCustomForm && (
                        <div className="space-y-2 mt-2 pt-2 border-t border-slate-500/10">
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="Cargo Name"
                              value={newValItem}
                              onChange={(e) => setNewValItem(e.target.value)}
                              className="bg-[#050807] border border-emerald-950/80 rounded px-2 py-1 text-[10px] text-white"
                            />
                            <input
                              type="text"
                              placeholder="Category"
                              value={newValCategory}
                              onChange={(e) => setNewValCategory(e.target.value)}
                              className="bg-[#050807] border border-emerald-950/80 rounded px-2 py-1 text-[10px] text-white"
                            />
                          </div>
                          <input
                            type="text"
                            placeholder="Description"
                            value={newValDesc}
                            onChange={(e) => setNewValDesc(e.target.value)}
                            className="w-full bg-[#050807] border border-emerald-950/80 rounded px-2 py-1 text-[10px] text-white"
                          />
                          <div className="grid grid-cols-3 gap-1.5">
                            <input
                              type="number"
                              placeholder="Qty"
                              value={newValQty}
                              onChange={(e) => setNewValQty(parseInt(e.target.value))}
                              className="bg-[#050807] border border-emerald-950/80 rounded px-1.5 py-1 text-[10px] text-white"
                            />
                            <input
                              type="number"
                              placeholder="Reward (₹)"
                              value={newValReward}
                              onChange={(e) => setNewValReward(parseFloat(e.target.value))}
                              className="bg-[#050807] border border-emerald-950/80 rounded px-1.5 py-1 text-[10px] text-white"
                            />
                            <input
                              type="number"
                              placeholder="Worth (₹)"
                              value={newValValue}
                              onChange={(e) => setNewValValue(parseFloat(e.target.value))}
                              className="bg-[#050807] border border-emerald-950/80 rounded px-1.5 py-1 text-[10px] text-white"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <input
                              type="text"
                              placeholder="Shop brand"
                              value={newValShop}
                              onChange={(e) => setNewValShop(e.target.value)}
                              className="bg-[#050807] border border-emerald-950/80 rounded px-2 py-1 text-[10px] text-white"
                            />
                            <input
                              type="text"
                              placeholder="Drop destination"
                              value={newValDeliveryLoc}
                              onChange={(e) => setNewValDeliveryLoc(e.target.value)}
                              className="bg-[#050807] border border-emerald-950/80 rounded px-2 py-1 text-[10px] text-white"
                            />
                          </div>
                          <button
                            onClick={(e) => {
                              injectCustomTask(e);
                              setShowSettingsApp(false);
                            }}
                            className="w-full py-1.5 bg-emerald-600 hover:bg-emerald-500 rounded text-[9.5px] font-bold text-black"
                          >
                            🚀 Inject Custom Run
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>

            {/* View screens dependent on selection */}
            {activeTab === 'history' ? (
              <div className="p-3">
                <TasksHistory
                  tasks={tasks}
                  setTasks={setTasks}
                  isLightTheme={isLightTheme}
                  currentPalette={currentPalette}
                  earnings={earnings}
                  setEarnings={setEarnings}
                  setCompletedTaskCount={setCompletedTaskCount}
                  onTaskSelect={setSelectedTaskIndex}
                  onLocateOnMap={(id) => {
                    const idx = tasks.findIndex(t => t.id === id);
                    if (idx !== -1) {
                      setSelectedTaskIndex(idx);
                    }
                    setActiveTab('radar');
                  }}
                />
              </div>
            ) : activeTab === 'profile' ? (
              <Profile 
                profile={profile}
                onBack={() => setActiveTab('radar')}
              />
            ) : (
              <div className="px-4 py-3 space-y-3">
                
                {/* Active Tracking Progression */}
                <div className="p-3 bg-slate-900/85 border border-emerald-955/80 rounded-xl text-left">
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mb-1">
                    <span>GPS RUN DEPLOYMENT:</span>
                    <span className="font-bold text-emerald-400 uppercase">
                      {activeTaskID ? (tasks.find(t => t.id === activeTaskID)?.status) : 'STANDBY'}
                    </span>
                  </div>
                  <div className="w-full bg-[#050807] h-1.5 rounded-full overflow-hidden border border-emerald-950 p-[1px]">
                    <div 
                      className="bg-gradient-to-r from-emerald-700 to-emerald-400 h-full rounded-full transition-all duration-300"
                      style={{ width: `${activeTaskID ? (simulatedProgress || 20) : 0}%` }}
                    />
                  </div>
                  {activeTaskID && (
                    <p className="text-[8.5px] text-slate-400 mt-1.5 flex items-center gap-1 font-mono">
                      <span className="animate-ping h-1 w-1 rounded-full bg-emerald-450 inline-block" />
                      GPS sync active. Executor coordinates shifting live...
                    </p>
                  )}
                </div>

                {/* Real-time contoured vector vector radar mapping canvas */}
                <div className="relative h-44 rounded-2xl bg-slate-950 border border-emerald-950 overflow-hidden box-border shadow-md select-none">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#11221a_1px,transparent_1px),linear-gradient(to_bottom,#11221a_1px,transparent_1px)] bg-[size:12px_12px]" />
                  
                  <svg className="absolute inset-0 h-full w-full opacity-15 stroke-emerald-850 animate-pulse" fill="none" strokeWidth="1">
                    <circle cx="170" cy="90" r="140" strokeDasharray="3,3" />
                    <circle cx="170" cy="90" r="90" />
                    <circle cx="170" cy="90" r="40" strokeWidth="1.2" />
                    <path d="M 0 90 L 340 90" />
                    <path d="M 170 0 L 170 180" />
                  </svg>

                  {activeTask && (
                    <>
                      {/* Dotted travel trajectory line */}
                      <svg className="absolute inset-0 h-full w-full stroke-emerald-500/30" strokeWidth="2" strokeDasharray="4,4">
                        <line 
                          x1={`${activeTask.coordinates.shopX}%`} 
                          y1={`${activeTask.coordinates.shopY}%`} 
                          x2={`${activeTask.coordinates.deliveryX}%`} 
                          y2={`${activeTask.coordinates.deliveryY}%`} 
                        />
                      </svg>

                      {/* Cover progression trail */}
                      {activeTaskID && (
                        <svg className="absolute inset-0 h-full w-full stroke-emerald-400" strokeWidth="2.2" strokeLinecap="round">
                          <line 
                            x1={`${activeTask.coordinates.shopX}%`} 
                            y1={`${activeTask.coordinates.shopY}%`} 
                            x2={`${gpsPos.x}%`} 
                            y2={`${gpsPos.y}%`} 
                          />
                        </svg>
                      )}

                      {/* Drop recipient flag */}
                      <div 
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-none"
                        style={{ left: `${activeTask.coordinates.deliveryX}%`, top: `${activeTask.coordinates.deliveryY}%` }}
                      >
                        <div className="h-5.5 w-5.5 rounded-full bg-slate-900 border-2 border-emerald-400 flex items-center justify-center shadow text-[9.5px]">
                          🏠
                        </div>
                      </div>

                      {/* Source retailer shop flag */}
                      <div 
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-25 pointer-events-none"
                        style={{ left: `${activeTask.coordinates.shopX}%`, top: `${activeTask.coordinates.shopY}%` }}
                      >
                        <div className="h-5.5 w-5.5 rounded-full bg-[#112F20] border-2 border-emerald-500 flex items-center justify-center shadow text-[9.5px]">
                          🏪
                        </div>
                      </div>

                      {/* Moving driver location marker */}
                      <div 
                        className="absolute -translate-x-1/2 -translate-y-1/2 z-30 transition-all duration-500 pointer-events-none"
                        style={{ left: `${gpsPos.x}%`, top: `${gpsPos.y}%` }}
                      >
                        <div className="relative">
                          <span className="absolute -inset-2 bg-emerald-400/30 rounded-full animate-ping" />
                          <div className="h-4 w-4 rounded-full bg-emerald-400 border border-white shadow flex items-center justify-center text-slate-950">
                            <Compass size={8} className="animate-spin-slow rotate-45" />
                          </div>
                        </div>
                      </div>
                    </>
                  )}

                  <div className="absolute top-2.5 left-2.5 bg-slate-950/85 border border-emerald-900 text-emerald-400 rounded px-1.5 py-0.5 text-[8px] font-mono font-bold flex items-center gap-1 shadow">
                    <span className="h-1 w-1 rounded-full bg-emerald-500 inline-block animate-pulse" />
                    <span>GPS ACTIVE</span>
                  </div>

                  <div className="absolute bottom-2 right-2 bg-[#10241C] border border-emerald-900 text-emerald-400 rounded px-1.5 py-0.5 text-[8px] font-mono">
                    Est: {activeTask?.estMinutes || 20} mins
                  </div>
                </div>

                {/* CURRENT TRACKED TASK DETAILS CONSOLE */}
                {activeTask && (
                  <div 
                    className="rounded-xl border p-3.5 shadow relative overflow-hidden transition-all duration-300 text-left"
                    style={{
                      backgroundColor: isLightTheme ? '#FFFFFF' : '#111E18',
                      borderColor: isLightTheme ? '#E2E8F0' : '#233F31',
                    }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <span className="text-[8px] bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 px-1.5 py-0.5 rounded font-mono font-bold">
                          ACTIVE FOCUS: {activeTask.id}
                        </span>
                        <h4 className="text-xs font-black tracking-tight mt-1" style={{ color: currentPalette.textColor }}>
                          {activeTask.itemName}
                        </h4>
                        <span className="text-[9.5px] block mt-0.5" style={{ color: currentPalette.mutedText }}>
                          📍 {activeTask.shopName} ➔ {activeTask.recipientName}
                        </span>
                      </div>
                      <div className="text-right shrink-0">
                        <span className="text-xs font-black block text-emerald-650" style={{ color: isLightTheme ? '#047857' : '#10B981' }}>
                          +₹{activeTask.reward.toFixed(2)}
                        </span>
                        <span className="text-[7.5px] font-mono text-slate-500 uppercase block">
                          Payout Fee
                        </span>
                      </div>
                    </div>

                    <div className="mt-2.5 pt-2.5 border-t border-dashed border-slate-500/15">
                      {activeTask.status === 'pending' && (
                        <div className="flex gap-2">
                          <button
                            onClick={() => handleDeclineTask(activeTask.id)}
                            className="flex-1 bg-red-950/10 hover:bg-red-950/20 text-red-600 text-[10px] font-bold py-1.5 px-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1"
                          >
                            <XCircle size={11} />
                            <span>Decline</span>
                          </button>
                          <button
                            onClick={() => handleAcceptTask(activeTask.id)}
                            className="flex-[1.5] bg-emerald-700 hover:bg-emerald-800 text-white text-[10px] font-black py-1.5 px-3 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 shadow"
                          >
                            <Check size={11} />
                            <span>Accept Track</span>
                          </button>
                        </div>
                      )}

                      {activeTask.status === 'accepted' && (
                        <button
                          onClick={() => handleProgressTask(activeTask)}
                          className="w-full text-[10px] font-bold py-1.5 px-3 rounded-lg text-white bg-emerald-800 hover:bg-emerald-900 cursor-pointer flex items-center justify-center gap-1 shadow"
                        >
                          <Truck size={12} />
                          <span>Depart to Retailer for Cargo Pickup</span>
                        </button>
                      )}

                      {activeTask.status === 'picked_up' && (
                        <button
                          onClick={() => handleProgressTask(activeTask)}
                          className="w-full text-[10px] font-bold py-1.5 px-3 rounded-lg text-black bg-amber-400 hover:bg-amber-500 cursor-pointer flex items-center justify-center gap-1.5 shadow"
                        >
                          <Navigation size={11} className="animate-spin-slow" />
                          <span>Depart with Package (In Transit to Destination)</span>
                        </button>
                      )}

                      {activeTask.status === 'in_transit' && (
                        <button
                          onClick={() => handleProgressTask(activeTask)}
                          className="w-full text-[10px] font-black py-1.5 px-3 rounded-lg text-black bg-teal-300 hover:bg-teal-400 cursor-pointer flex items-center justify-center gap-1 shadow"
                        >
                          <CheckCircle2 size={11} />
                          <span>Deliver Cargo & Claim ₹{activeTask.reward.toFixed(2)}</span>
                        </button>
                      )}

                      {activeTask.status === 'completed' && (
                        <div className="flex items-center justify-between text-[10.5px] font-bold px-1 py-0.5">
                          <span className="text-emerald-500 flex items-center gap-1 font-extrabold uppercase">
                            <CheckCircle2 size={12} className="text-emerald-400" /> ✓ Run Succeeded
                          </span>
                          <button
                            onClick={() => handleRestartTask(activeTask.id)}
                            className="bg-stone-200 hover:bg-stone-300 text-stone-700 text-[8.5px] py-0.5 px-2 rounded cursor-pointer"
                          >
                            Reset
                          </button>
                        </div>
                      )}

                      {activeTask.status === 'declined' && (
                        <div className="flex items-center justify-between text-[10.5px] font-bold px-1 py-0.5">
                          <span className="text-red-500 flex items-center gap-1 font-extrabold uppercase">
                            <XCircle size={12} className="text-red-400" /> ✗ Route Bypassed
                          </span>
                          <button
                            onClick={() => handleRestartTask(activeTask.id)}
                            className="bg-stone-200 hover:bg-stone-300 text-stone-700 text-[8.5px] py-0.5 px-2 rounded cursor-pointer"
                          >
                            Restore Offer
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* SCROLL STREAM OF AVAILABLE DISPATCH RUNS */}
                <div className="space-y-3 mt-4 text-left font-sans">
                  <div className="flex justify-between items-center text-[9px] text-slate-400 font-mono px-1">
                    <span>DISPATCH ACTIVE RUN FEED ({tasks.length})</span>
                    <span>TAP TO RADAR-LOCATE</span>
                  </div>

                  {tasks.map((task, idx) => {
                    const isSelected = selectedTaskIndex === idx;
                    return (
                      <div 
                        key={task.id}
                        onClick={() => setSelectedTaskIndex(idx)}
                        className={`rounded-xl border transition-all duration-300 p-3.5 shadow-md relative overflow-hidden cursor-pointer ${
                          isSelected 
                            ? 'ring-2 ring-emerald-500/80 scale-[1.01]' 
                            : 'opacity-90 hover:opacity-100 hover:scale-[1.002]'
                        }`}
                        style={{
                          backgroundColor: currentPalette.cardBg,
                          borderColor: isSelected ? '#10B981' : currentPalette.cardBorder,
                        }}
                      >
                        <div className="absolute inset-0 noise-heavy-overlay opacity-5 pointer-events-none" />

                        <div className="flex justify-between items-start mb-2 relative z-10">
                          <div>
                            <div className="flex items-center gap-1.5">
                              <span className="text-[8px] bg-[#1d3e2f] text-emerald-250 px-1.5 py-0.2 rounded font-mono font-bold shrink-0">
                                {task.id}
                              </span>
                              <span className={`text-[8.5px] px-1.5 py-0.2 rounded font-mono font-bold uppercase ${
                                task.status === 'pending' ? 'bg-amber-50 text-amber-800' :
                                task.status === 'accepted' ? 'bg-sky-50 text-sky-850' :
                                task.status === 'picked_up' ? 'bg-blue-50 text-blue-805' :
                                task.status === 'in_transit' ? 'bg-teal-50 text-teal-850' :
                                task.status === 'completed' ? 'bg-emerald-50 text-emerald-800' :
                                'bg-red-50 text-red-800'
                              }`}>
                                {task.status.replace('_', ' ')}
                              </span>
                            </div>
                            <span className="text-[9px] opacity-75 block font-semibold mt-1" style={{ color: currentPalette.textColor }}>
                              {task.category}
                            </span>
                            <h4 className="text-xs font-black tracking-tight mt-0.5" style={{ color: currentPalette.textColor }}>
                              {task.itemName}
                            </h4>
                          </div>
                          <div className="text-right shrink-0">
                            <p className="text-[8px] opacity-70 font-mono" style={{ color: currentPalette.textColor }}>Quantity</p>
                            <p className="text-xs font-black" style={{ color: currentPalette.textColor }}>{task.quantity} units</p>
                          </div>
                        </div>

                        <p 
                          className="text-[10px] italic leading-relaxed pb-2 border-b border-dashed mb-2"
                          style={{ 
                            color: currentPalette.mutedText, 
                            borderColor: `${currentPalette.textColor}20` 
                          }}
                        >
                          "{task.itemDescription}"
                        </p>

                        <div className="flex items-start gap-1.5 text-[9.5px]">
                          <ShoppingBag size={10} style={{ color: currentPalette.textColor }} className="shrink-0 mt-0.5 opacity-70" />
                          <div className="min-w-0">
                            <span className="text-[8.5px] font-bold block" style={{ color: currentPalette.textColor }}>{task.shopName}</span>
                            <span className="text-[8px] block truncate opacity-75 animate-pulse" style={{ color: currentPalette.textColor }}>{task.shopLocation}</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

              </div>
            )}
          </div>

          {/* APP SCREEN FIXED BOTTOM DOCK TRIGGERS */}
          {activeTab === 'radar' && activeTask && (
            <div className="absolute bottom-0 inset-x-0 h-16 bg-[#040807]/90 border-t border-emerald-950/40 px-4 flex items-center justify-between z-30 backdrop-blur-sm">
              <div className="w-full flex gap-2">
                {activeTask.status === 'pending' && (
                  <>
                    <button
                      onClick={() => handleDeclineTask(activeTask.id)}
                      className="flex-1 bg-red-950/40 hover:bg-red-950/60 border border-red-900/40 text-red-200 text-[10.5px] font-bold py-2.5 px-3 rounded-xl transition-colors cursor-pointer flex items-center justify-center gap-1"
                    >
                      <XCircle size={13} />
                      <span>Decline</span>
                    </button>

                    <button
                      onClick={() => handleAcceptTask(activeTask.id)}
                      className="flex-[1.5] text-[10.5px] font-bold py-2.5 px-4 rounded-xl transition-all shadow-md cursor-pointer flex items-center justify-center gap-1"
                      style={{
                        backgroundColor: currentPalette.buttonBg,
                        color: currentPalette.buttonText,
                      }}
                    >
                      <CheckCircle2 size={13} />
                      <span>Accept Run</span>
                    </button>
                  </>
                )}

                {activeTask.status === 'accepted' && (
                  <button
                    onClick={() => handleProgressTask(activeTask)}
                    className="w-full text-[10.5px] font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 text-slate-950 bg-emerald-400 hover:bg-emerald-300 shadow"
                  >
                    <Truck size={13} className="animate-pulse" />
                    <span>Go Pick Up Cargo (₹{activeTask.packageAmount.toFixed(0)} protected)</span>
                  </button>
                )}

                {activeTask.status === 'picked_up' && (
                  <button
                    onClick={() => handleProgressTask(activeTask)}
                    className="w-full text-[10.5px] font-bold py-2.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 text-slate-950 bg-amber-400 hover:bg-amber-300 shadow"
                  >
                    <Navigation size={13} className="animate-bounce" />
                    <span>In Transit (Move to Destination)</span>
                  </button>
                )}

                {activeTask.status === 'in_transit' && (
                  <button
                    onClick={() => handleProgressTask(activeTask)}
                    className="w-full text-[10.5px] font-black py-2.5 px-4 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 text-black bg-teal-300 hover:bg-teal-400 shadow"
                  >
                    <CheckCircle2 size={13} />
                    <span>Finish Hand Over & Claim +₹{activeTask.reward.toFixed(2)}</span>
                  </button>
                )}

                {activeTask.status === 'completed' && (
                  <div className="w-full flex items-center justify-between text-[11px] font-semibold px-1">
                    <span className="text-emerald-400 flex items-center gap-1 font-bold">
                      <CheckCircle2 size={14} className="text-emerald-400" /> FULFILLED SUCCESSFULLY
                    </span>
                    <button
                      onClick={() => handleRestartTask(activeTask.id)}
                      className="bg-slate-900 text-slate-400 p-2 rounded-xl border border-slate-800 cursor-pointer hover:text-white"
                    >
                      <RotateCcw size={11} />
                    </button>
                  </div>
                )}

                {activeTask.status === 'declined' && (
                  <div className="w-full flex items-center justify-between text-[11px] font-semibold px-1">
                    <span className="text-rose-450 flex items-center gap-1 font-bold uppercase select-none">
                      <XCircle size={14} /> Bypass Active
                    </span>
                    <button
                      onClick={() => handleRestartTask(activeTask.id)}
                      className="bg-slate-900 text-slate-350 px-3 py-1 rounded-lg border border-slate-800 text-[10px] cursor-pointer"
                    >
                      Re-Offer
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}
