"use client";

import { useEffect, useMemo, useState } from "react";

const monthNames = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const weekDays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

const monthImages = {
  0: "https://images.unsplash.com/photo-1483664852095-d6cc6870702d?auto=format&fit=crop&w=1200&q=80", // Jan - winter
  1: "https://images.unsplash.com/photo-1676279659947-7d02d1b07808?q=80&w=1331&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D", // Feb
  2: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?auto=format&fit=crop&w=1200&q=80", // Mar - spring
  3: "https://images.unsplash.com/photo-1462275646964-a0e3386b89fa?auto=format&fit=crop&w=1200&q=80", // Apr
  4: "https://images.unsplash.com/photo-1465146344425-f00d5f5c8f07?auto=format&fit=crop&w=1200&q=80", // May
  5: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80", // Jun - summer
  6: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80", // Jul
  7: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=1200&q=80", // Aug
  8: "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1200&q=80", // Sep - autumn
  9: "https://images.unsplash.com/photo-1477414348463-c0eb7f1359b6?auto=format&fit=crop&w=1200&q=80", // Oct
  10: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?auto=format&fit=crop&w=1200&q=80", // Nov
  11: "https://images.unsplash.com/photo-1482192596544-9eb780fc7f66?auto=format&fit=crop&w=1200&q=80", // Dec
};

function formatDateKey(date) {
  return `${date.getFullYear()}-${date.getMonth()}-${date.getDate()}`;
}

function isSameDay(a, b) {
  if (!a || !b) return false;
  return (
    a.getFullYear() === b.getFullYear() &&
    a.getMonth() === b.getMonth() &&
    a.getDate() === b.getDate()
  );
}

function isToday(date) {
  const today = new Date();
  return isSameDay(today, date);
}

function getMonthGrid(year, month) {
  const firstDay = new Date(year, month, 1);
  const startDay = (firstDay.getDay() + 6) % 7; // Monday first
  const startDate = new Date(year, month, 1 - startDay);

  const days = [];

  for (let i = 0; i < 42; i++) {
    const current = new Date(startDate);
    current.setDate(startDate.getDate() + i);

    days.push({
      date: current,
      currentMonth: current.getMonth() === month,
    });
  }

  return days;
}

export default function WallCalendar() {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(today.getMonth());
  const [currentYear, setCurrentYear] = useState(today.getFullYear());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  const [notes, setNotes] = useState("");

  const storageKey = useMemo(() => {
    const start = startDate ? formatDateKey(startDate) : "none";
    const end = endDate ? formatDateKey(endDate) : "none";
    return `calendar-notes-${start}-${end}`;
  }, [startDate, endDate]);

  useEffect(() => {
    const saved = localStorage.getItem(storageKey);
    setNotes(saved || "");
  }, [storageKey]);

  useEffect(() => {
    localStorage.setItem(storageKey, notes);
  }, [notes, storageKey]);

  const days = useMemo(() => {
    return getMonthGrid(currentYear, currentMonth);
  }, [currentYear, currentMonth]);

  function handlePrevMonth() {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonth((prev) => prev - 1);
    }
  }

  function handleNextMonth() {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonth((prev) => prev + 1);
    }
  }

  function handleDateClick(date) {
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
      return;
    }

    if (date < startDate) {
      setEndDate(startDate);
      setStartDate(date);
      return;
    }

    setEndDate(date);
  }

  function isInRange(date) {
    if (!startDate || !endDate) return false;
    return date > startDate && date < endDate;
  }

  function clearSelection() {
    setStartDate(null);
    setEndDate(null);
    setNotes("");
  }

  const selectedSummary =
    startDate && endDate
      ? `${startDate.toDateString()} → ${endDate.toDateString()}`
      : startDate
      ? `Start: ${startDate.toDateString()}`
      : "No dates selected";

  const heroImage = monthImages[currentMonth];

  return (
    <section className="overflow-hidden rounded-[28px] bg-white shadow-2xl">
      <div className="grid md:grid-cols-[1.1fr_1fr]">
        {/* Left Panel */}
        <div className="relative min-h-[340px] bg-neutral-900 text-white">
          <img
            src={heroImage}
            alt={`${monthNames[currentMonth]} seasonal wallpaper`}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-black/10" />

          {/* Calendar hanging rings */}
          <div className="absolute left-1/2 top-0 z-20 flex -translate-x-1/2 gap-3 pt-3">
            <span className="h-4 w-4 rounded-full border-2 border-white/80 bg-transparent"></span>
            <span className="h-4 w-4 rounded-full border-2 border-white/80 bg-transparent"></span>
            <span className="h-4 w-4 rounded-full border-2 border-white/80 bg-transparent"></span>
          </div>

          <div className="relative flex h-full flex-col justify-between p-6 pt-10 md:p-8 md:pt-12">
            <div className="flex items-start justify-between">
              <div className="rounded-full border border-white/30 bg-white/10 px-4 py-1 text-sm backdrop-blur">
                Interactive Wall Calendar
              </div>
            </div>

            <div>
              <p className="text-sm uppercase tracking-[0.25em] text-white/80">
                {currentYear}
              </p>
              <h1 className="mt-2 text-4xl font-bold md:text-5xl">
                {monthNames[currentMonth]}
              </h1>
              <p className="mt-3 max-w-md text-sm text-white/85 md:text-base">
                Select a date range, write notes, and manage your month in a
                clean wall-calendar layout.
              </p>
            </div>
          </div>
        </div>

        {/* Right Panel */}
        <div className="bg-white p-4 md:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <button
              onClick={handlePrevMonth}
              className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium transition hover:bg-neutral-100"
            >
              ← Prev
            </button>

            <div className="text-center">
              <h2 className="text-xl font-bold text-neutral-900 md:text-2xl">
                {monthNames[currentMonth]} {currentYear}
              </h2>
              <p className="text-sm text-neutral-500">Choose your date range</p>
            </div>

            <button
              onClick={handleNextMonth}
              className="rounded-full border border-neutral-300 px-4 py-2 text-sm font-medium transition hover:bg-neutral-100"
            >
              Next →
            </button>
          </div>

          <div className="mb-4 grid grid-cols-7 gap-2">
            {weekDays.map((day) => (
              <div
                key={day}
                className="pb-2 text-center text-xs font-semibold uppercase tracking-wide text-neutral-500 md:text-sm"
              >
                {day}
              </div>
            ))}

            {days.map(({ date, currentMonth: isCurrentMonthDay }) => {
              const isStart = isSameDay(date, startDate);
              const isEnd = isSameDay(date, endDate);
              const inRange = isInRange(date);
              const todayMatch = isToday(date);

              const dayOfWeek = date.getDay(); // 0 Sunday, 6 Saturday
              const isSaturday = dayOfWeek === 6;
              const isSunday = dayOfWeek === 0;

              let dayClasses =
                "relative aspect-square rounded-2xl border text-sm font-medium transition-all duration-200 md:text-base hover:-translate-y-0.5 hover:shadow-sm";

              if (isCurrentMonthDay) {
                dayClasses += " border-neutral-200 bg-white text-neutral-900";
              } else {
                dayClasses += " border-neutral-100 bg-neutral-50 text-neutral-400";
              }

              if (isCurrentMonthDay && isSaturday && !isStart && !isEnd && !inRange) {
                dayClasses += " border-sky-100 bg-sky-50 text-sky-700";
              }

              if (isCurrentMonthDay && isSunday && !isStart && !isEnd && !inRange) {
                dayClasses += " border-rose-100 bg-rose-50 text-rose-700";
              }

              if (inRange) {
                dayClasses += " border-sky-200 bg-sky-100 text-sky-900";
              }

              if (isStart || isEnd) {
                dayClasses += " border-sky-600 bg-sky-600 text-white shadow-md";
              }

              if (todayMatch && !isStart && !isEnd) {
                dayClasses += " ring-2 ring-neutral-300";
              }

              return (
                <button
                  key={formatDateKey(date)}
                  onClick={() => handleDateClick(date)}
                  className={dayClasses}
                >
                  <span>{date.getDate()}</span>
                </button>
              );
            })}
          </div>

          <div className="mb-4 rounded-2xl bg-neutral-50 p-4">
            <div className="flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold text-neutral-800">
                  Selected Range
                </p>
                <p className="mt-1 text-sm text-neutral-600">
                  {selectedSummary}
                </p>
              </div>

              <button
                onClick={clearSelection}
                className="rounded-full border border-neutral-300 px-3 py-2 text-xs font-semibold transition hover:bg-white"
              >
                Clear
              </button>
            </div>
          </div>

          <div className="rounded-2xl border border-neutral-200 bg-white p-4">
            <label className="mb-2 block text-sm font-semibold text-neutral-800">
              Notes
            </label>
            <textarea
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Write notes for the selected date or date range..."
              className="min-h-[140px] w-full resize-none rounded-2xl border border-neutral-200 p-4 text-sm outline-none transition focus:border-sky-400"
            />
            <p className="mt-2 text-xs text-neutral-500">
              Notes are saved in your browser using localStorage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}