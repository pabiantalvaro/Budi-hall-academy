/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CalendarEvent } from '../types';
import { Calendar, Plus, Clock, Tag, X, ChevronLeft, ChevronRight, Info } from 'lucide-react';

// ==========================================
// SECTION: CALENDAR VIEW COMPONENT
// Purpose: Renders a fully interactive calendar, allowing students
// to toggle months, click specific dates, view scheduled events,
// and create custom study/personal school agendas.
// ==========================================

interface CalendarViewProps {
  events: CalendarEvent[];
  onAddEvent: (event: Omit<CalendarEvent, 'id'>) => void;
  showNotification: (title: string, msg: string) => void;
}

export default function CalendarView({ events, onAddEvent, showNotification }: CalendarViewProps) {
  // We'll set initial date state based on current time from metadata: 2026-06-29
  const [currentDate, setCurrentDate] = useState<Date>(new Date(2026, 5, 29)); // June 2026 (0-indexed month)
  const [selectedDay, setSelectedDay] = useState<number>(29);
  const [showAddForm, setShowAddForm] = useState(false);

  // Form states
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('10:00');
  const [newType, setNewType] = useState<'academic' | 'social' | 'exam' | 'admin'>('academic');
  const [newDesc, setNewDesc] = useState('');

  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Days in selected month
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  // First day offset (0: Sun, 1: Mon, etc.)
  const firstDayIndex = new Date(year, month, 1).getDay();

  // Helper arrays
  const daysArray = Array.from({ length: daysInMonth }, (_, i) => i + 1);
  const emptyBoxes = Array.from({ length: firstDayIndex }, (_, i) => i);

  // Filter events for a given day
  const getEventsForDay = (dayNum: number) => {
    const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(dayNum).padStart(2, '0')}`;
    return events.filter(e => e.date === formattedDate);
  };

  const handleDayClick = (dayNum: number) => {
    setSelectedDay(dayNum);
  };

  const handlePrevMonth = () => {
    const newDate = new Date(year, month - 1, 1);
    setCurrentDate(newDate);
    setSelectedDay(1);
  };

  const handleNextMonth = () => {
    const newDate = new Date(year, month + 1, 1);
    setCurrentDate(newDate);
    setSelectedDay(1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert('Please enter an event title');
      return;
    }

    const formattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`;
    
    onAddEvent({
      title: newTitle,
      date: formattedDate,
      type: newType,
      time: newTime,
      description: newDesc
    });

    showNotification('Event Scheduled', `Successfully added "${newTitle}" on ${monthNames[month]} ${selectedDay}, ${year}.`);
    
    // Reset form
    setNewTitle('');
    setNewTime('10:00');
    setNewType('academic');
    setNewDesc('');
    setShowAddForm(false);
  };

  const selectedFormattedDate = `${year}-${String(month + 1).padStart(2, '0')}-${String(selectedDay).padStart(2, '0')}`;
  const selectedDayEvents = events.filter(e => e.date === selectedFormattedDate);

  const getEventBadgeColor = (type: string) => {
    switch (type) {
      case 'academic': return 'bg-teal-500/10 text-teal-700 border-teal-500/20';
      case 'social': return 'bg-amber-500/10 text-amber-700 border-amber-500/20';
      case 'exam': return 'bg-red-500/10 text-red-700 border-red-500/20';
      case 'admin': return 'bg-blue-500/10 text-blue-700 border-blue-500/20';
      default: return 'bg-slate-500/10 text-slate-700 border-slate-500/20';
    }
  };

  const getEventDotColor = (type: string) => {
    switch (type) {
      case 'academic': return 'bg-teal-500';
      case 'social': return 'bg-amber-500';
      case 'exam': return 'bg-red-500';
      case 'admin': return 'bg-blue-500';
      default: return 'bg-slate-500';
    }
  };

  return (
    <div id="calendar-view-container" class="space-y-8 animate-fade-in">
      
      {/* Header Heading */}
      <div class="flex items-center justify-between">
        <h2 class="text-2xl md:text-3xl font-black text-slate-900 tracking-tight">Academic Year: 26/27</h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side: Calendar Grid */}
        <div class="lg:col-span-8 bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] space-y-6">
          
          {/* Header Month Switcher */}
          <div class="flex items-center justify-between">
            <h3 class="text-xl font-extrabold text-slate-800 tracking-tight">
              {monthNames[month]} <span class="text-brand-darkTeal">{year}</span>
            </h3>
            <div class="flex items-center gap-1.5 bg-slate-100 p-1 rounded-full">
              <button 
                onClick={handlePrevMonth}
                class="p-2 hover:bg-white rounded-full transition-all text-slate-600 hover:text-slate-950 active:scale-95"
                title="Previous Month"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button 
                onClick={handleNextMonth}
                class="p-2 hover:bg-white rounded-full transition-all text-slate-600 hover:text-slate-950 active:scale-95"
                title="Next Month"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Weekday Titles */}
          <div class="grid grid-cols-7 gap-1 text-center font-bold text-xs uppercase tracking-wider text-slate-400 py-2 border-b border-slate-100">
            <div>Sun</div>
            <div>Mon</div>
            <div>Tue</div>
            <div>Wed</div>
            <div>Thu</div>
            <div>Fri</div>
            <div>Sat</div>
          </div>

          {/* Calendar Days Grid */}
          <div class="grid grid-cols-7 gap-2">
            {/* Empty boxes for offset */}
            {emptyBoxes.map(box => (
              <div key={`empty-${box}`} class="aspect-square bg-slate-50/40 rounded-xl"></div>
            ))}

            {/* Actual day cells */}
            {daysArray.map(dayNum => {
              const isSelected = selectedDay === dayNum;
              const isToday = dayNum === 29 && month === 5 && year === 2026; // June 29, 2026 from user's environment
              const dayEvents = getEventsForDay(dayNum);
              
              return (
                <button
                  key={`day-${dayNum}`}
                  onClick={() => handleDayClick(dayNum)}
                  class={`aspect-square relative rounded-xl font-bold text-sm flex flex-col items-center justify-center transition-all duration-150 active:scale-95 ${
                    isSelected 
                      ? 'bg-brand-darkTeal text-white shadow-md shadow-teal-700/20' 
                      : isToday
                      ? 'bg-brand-lightCyan text-brand-darkTeal ring-2 ring-brand-darkTeal/20'
                      : 'bg-slate-50/70 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  {/* Day Number */}
                  <span>{dayNum}</span>

                  {/* Micro-Event Dots */}
                  {dayEvents.length > 0 && (
                    <div class="absolute bottom-1.5 flex gap-1 justify-center w-full px-1">
                      {dayEvents.slice(0, 3).map((ev, idx) => (
                        <span 
                          key={ev.id} 
                          class={`w-1.5 h-1.5 rounded-full ${isSelected ? 'bg-white' : getEventDotColor(ev.type)}`}
                        ></span>
                      ))}
                      {dayEvents.length > 3 && (
                        <span class={`text-[8px] font-medium leading-none ${isSelected ? 'text-white' : 'text-slate-400'}`}>+</span>
                      )}
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div class="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 pt-4 border-t border-slate-100 text-xs font-bold text-slate-500">
            <span class="flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 bg-teal-500 rounded-full"></span> Academic
            </span>
            <span class="flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 bg-amber-500 rounded-full"></span> Social
            </span>
            <span class="flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 bg-red-500 rounded-full"></span> Exams
            </span>
            <span class="flex items-center gap-1.5">
              <span class="w-2.5 h-2.5 bg-blue-500 rounded-full"></span> Admin
            </span>
          </div>

        </div>

        {/* Right Side: Event Details & Custom Scheduling Form */}
        <div class="lg:col-span-4 space-y-6">
          
          {/* Day's Agenda Card */}
          <div class="bg-white rounded-3xl p-6 border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.03)] space-y-4">
            <div class="flex items-center justify-between pb-3 border-b border-slate-100">
              <div>
                <h4 class="font-extrabold text-slate-800 tracking-tight text-base">Agenda</h4>
                <p class="text-xs text-slate-400 mt-0.5 font-semibold">
                  {monthNames[month]} {selectedDay}, {year}
                </p>
              </div>
              <button
                onClick={() => setShowAddForm(!showAddForm)}
                class="bg-brand-darkTeal/10 hover:bg-brand-darkTeal hover:text-white text-brand-darkTeal p-2 rounded-xl transition-all active:scale-95 flex items-center justify-center gap-1.5 font-bold text-xs"
              >
                {showAddForm ? <X className="w-3.5 h-3.5" /> : <Plus className="w-3.5 h-3.5" />}
                <span>{showAddForm ? 'Cancel' : 'Add'}</span>
              </button>
            </div>

            {/* Dynamic Event Scheduler Form */}
            {showAddForm ? (
              <form onSubmit={handleSubmit} class="space-y-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100 animate-fade-in">
                <h5 class="text-xs font-extrabold text-slate-500 uppercase tracking-wider">Schedule New Agenda</h5>
                
                <div>
                  <label class="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wide mb-1">Title</label>
                  <input 
                    type="text" 
                    value={newTitle}
                    onChange={e => setNewTitle(e.target.value)}
                    placeholder="E.g. Study Chemistry chapter 3" 
                    class="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-brand-darkTeal font-medium text-slate-800"
                    required
                  />
                </div>

                <div class="grid grid-cols-2 gap-3">
                  <div>
                    <label class="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wide mb-1">Time</label>
                    <input 
                      type="time" 
                      value={newTime}
                      onChange={e => setNewTime(e.target.value)}
                      class="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-brand-darkTeal font-medium text-slate-800"
                      required
                    />
                  </div>
                  <div>
                    <label class="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wide mb-1">Type</label>
                    <select 
                      value={newType}
                      onChange={e => setNewType(e.target.value as any)}
                      class="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-brand-darkTeal font-bold text-slate-700"
                    >
                      <option value="academic">Academic</option>
                      <option value="social">Social</option>
                      <option value="exam">Exam</option>
                      <option value="admin">Admin</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label class="block text-[11px] font-extrabold text-slate-400 uppercase tracking-wide mb-1">Brief Info</label>
                  <textarea 
                    value={newDesc}
                    onChange={e => setNewDesc(e.target.value)}
                    placeholder="Short description..." 
                    class="w-full bg-white border border-slate-200 rounded-xl px-3 py-2 text-sm focus:outline-none focus:border-brand-darkTeal font-medium text-slate-800 h-16 resize-none"
                  />
                </div>

                <button 
                  type="submit"
                  class="w-full bg-brand-darkTeal hover:bg-teal-700 text-white font-bold py-2.5 rounded-xl text-xs shadow-sm transition-all active:scale-95 flex items-center justify-center gap-1.5"
                >
                  <Plus className="w-4 h-4" />
                  <span>Create Agenda</span>
                </button>
              </form>
            ) : (
              /* Events List for selected day */
              <div class="space-y-3">
                {selectedDayEvents.length === 0 ? (
                  <div class="text-center py-8 bg-slate-50/50 rounded-2xl border border-slate-100 flex flex-col items-center justify-center text-slate-400">
                    <Info className="w-6 h-6 text-slate-300 mb-2" />
                    <p class="text-sm font-semibold">No schedules for today</p>
                    <p class="text-[11px] text-slate-400 mt-0.5">Click "Add" to note down a task.</p>
                  </div>
                ) : (
                  selectedDayEvents.map(event => (
                    <div 
                      key={event.id}
                      class={`p-4 rounded-2xl border border-slate-100 space-y-2 bg-slate-50/60 shadow-sm relative group hover:border-slate-200 transition-colors`}
                    >
                      <div class="flex items-start justify-between gap-2">
                        <span class={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${getEventBadgeColor(event.type)}`}>
                          {event.type}
                        </span>
                        <span class="text-[11px] font-bold text-slate-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {event.time}
                        </span>
                      </div>
                      <h5 class="font-extrabold text-slate-800 text-sm tracking-tight leading-tight">
                        {event.title}
                      </h5>
                      {event.description && (
                        <p class="text-xs text-slate-500 leading-snug font-medium">
                          {event.description}
                        </p>
                      )}
                    </div>
                  ))
                )}
              </div>
            )}
          </div>

          {/* Quick Stats Widget */}
          <div class="bg-brand-cardBlue rounded-3xl p-6 border border-[#C5DCE1] space-y-4">
            <h4 class="font-extrabold text-slate-800 tracking-tight text-sm uppercase">Calendar Health</h4>
            <div class="grid grid-cols-2 gap-4">
              <div class="bg-white/60 p-3 rounded-2xl border border-[#C5DCE1]/40 text-center">
                <span class="text-xs font-semibold text-slate-500 block">Total Events</span>
                <span class="text-2xl font-black text-[#137882] block mt-0.5">{events.length}</span>
              </div>
              <div class="bg-white/60 p-3 rounded-2xl border border-[#C5DCE1]/40 text-center">
                <span class="text-xs font-semibold text-slate-500 block">This Month</span>
                <span class="text-2xl font-black text-[#137882] block mt-0.5">
                  {events.filter(e => e.date.startsWith(`${year}-${String(month + 1).padStart(2, '0')}`)).length}
                </span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
