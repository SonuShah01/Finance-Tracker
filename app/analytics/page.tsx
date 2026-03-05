'use client';

import { useState, useRef, useEffect } from 'react';
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Download,
  TrendingUp,
  Home,
  Utensils,
  Car,
  Film,
  ArrowRight,
} from 'lucide-react';

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const MONTH_FULL = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

// Mock data per month index (0=Jan..11=Dec)
const MONTHLY_DATA: Record<number, { income: number; expenses: number; savings: number; growth: string }> = {
  0: { income: 7200, expenses: 3100, savings: 4100, growth: '+8%' },
  1: { income: 6800, expenses: 2900, savings: 3900, growth: '+6%' },
  2: { income: 7500, expenses: 3300, savings: 4200, growth: '+10%' },
  3: { income: 7800, expenses: 3400, savings: 4400, growth: '+11%' },
  4: { income: 8000, expenses: 3600, savings: 4400, growth: '+9%' },
  5: { income: 7600, expenses: 3200, savings: 4400, growth: '+8%' },
  6: { income: 8100, expenses: 3700, savings: 4400, growth: '+12%' },
  7: { income: 8300, expenses: 3800, savings: 4500, growth: '+13%' },
  8: { income: 7900, expenses: 3500, savings: 4400, growth: '+9%' },
  9: { income: 8200, expenses: 3700, savings: 4500, growth: '+12%' },
  10: { income: 8500, expenses: 3900, savings: 4600, growth: '+14%' },
  11: { income: 9000, expenses: 4100, savings: 4900, growth: '+16%' },
};

// Bar chart data: 6 bars (months), income height %, expense height %
const BAR_DATA: Record<'monthly' | 'yearly', { label: string; incH: number; expH: number; tooltip: string }[]> = {
  monthly: [
    { label: 'May', incH: 60, expH: 45, tooltip: '$8,000 Income / $3,600 Exp' },
    { label: 'Jun', incH: 55, expH: 30, tooltip: '$7,600 Income / $3,200 Exp' },
    { label: 'Jul', incH: 75, expH: 50, tooltip: '$8,100 Income / $3,700 Exp' },
    { label: 'Aug', incH: 80, expH: 65, tooltip: '$8,300 Income / $3,800 Exp' },
    { label: 'Sep', incH: 65, expH: 40, tooltip: '$7,900 Income / $3,500 Exp' },
    { label: 'Oct', incH: 90, expH: 45, tooltip: '$8,200 Income / $3,700 Exp' },
  ],
  yearly: [
    { label: '2018', incH: 40, expH: 35, tooltip: '$72K Income / $42K Exp' },
    { label: '2019', incH: 50, expH: 40, tooltip: '$84K Income / $48K Exp' },
    { label: '2020', incH: 45, expH: 55, tooltip: '$78K Income / $61K Exp' },
    { label: '2021', incH: 65, expH: 50, tooltip: '$90K Income / $54K Exp' },
    { label: '2022', incH: 75, expH: 55, tooltip: '$96K Income / $58K Exp' },
    { label: '2023', incH: 90, expH: 45, tooltip: '$100K Income / $44K Exp' },
  ],
};

export default function Analytics() {
  const [period, setPeriod] = useState<'monthly' | 'yearly'>('monthly');
  const [calOpen, setCalOpen] = useState(false);
  const [selectedMonth, setSelectedMonth] = useState(9); // October (0-indexed)
  const [selectedYear, setSelectedYear] = useState(2023);
  const [calYear, setCalYear] = useState(2023); // year shown in picker
  const calRef = useRef<HTMLDivElement>(null);

  // Close calendar on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (calRef.current && !calRef.current.contains(e.target as Node)) {
        setCalOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const data = MONTHLY_DATA[selectedMonth];
  const bars = BAR_DATA[period];

  const calendarLabel =
    period === 'monthly'
      ? `${MONTH_FULL[selectedMonth]} ${selectedYear}`
      : `${selectedYear}`;

  const handleDownload = () => {
    const rows = [
      ['Date', 'Category', 'Type', 'Amount'],
      [`${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-01`, 'Salary', 'Income', data.income],
      [`${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-02`, 'Rent', 'Expense', Math.round(data.expenses * 0.35)],
      [`${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-05`, 'Food', 'Expense', Math.round(data.expenses * 0.25)],
      [`${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-12`, 'Travel', 'Expense', Math.round(data.expenses * 0.20)],
      [`${selectedYear}-${String(selectedMonth + 1).padStart(2, '0')}-18`, 'Shopping', 'Expense', Math.round(data.expenses * 0.20)],
    ];
    const csv = rows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance_report_${MONTHS[selectedMonth]}_${selectedYear}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <main className="flex-1 overflow-y-auto bg-background-light dark:bg-background-dark">
      <div className="max-w-[1200px] mx-auto p-4 md:p-8 flex flex-col gap-8">

        {/* Header */}
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2">
            <h2 className="text-text-main dark:text-white text-3xl md:text-4xl font-extrabold tracking-tight">
              Analytics &amp; Reports
            </h2>
            <p className="text-text-secondary dark:text-gray-400 text-base">
              Overview of your financial health for{' '}
              <span className="font-semibold text-text-main dark:text-white">{calendarLabel}</span>
            </p>
          </div>

          <div className="flex gap-2 items-center">
            {/* Calendar Picker */}
            <div className="relative" ref={calRef}>
              <button
                onClick={() => setCalOpen((o) => !o)}
                className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 px-4 py-2 rounded-lg text-sm font-medium text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors flex items-center gap-2 shadow-sm"
              >
                <Calendar className="w-4 h-4 text-primary" />
                {calendarLabel}
                <ChevronDown className={`w-4 h-4 transition-transform ${calOpen ? 'rotate-180' : ''}`} />
              </button>

              {calOpen && (
                <div className="absolute right-0 mt-2 z-50 bg-surface-light dark:bg-[#1a1a2e] border border-white/10 rounded-2xl shadow-2xl shadow-black/40 p-4 w-[280px]">
                  {/* Year navigation */}
                  <div className="flex items-center justify-between mb-4">
                    <button
                      onClick={() => setCalYear((y) => y - 1)}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-text-secondary hover:text-text-main transition-colors"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <span className="text-sm font-bold text-text-main">{calYear}</span>
                    <button
                      onClick={() => setCalYear((y) => y + 1)}
                      className="p-1.5 rounded-lg hover:bg-white/10 text-text-secondary hover:text-text-main transition-colors"
                      disabled={calYear >= new Date().getFullYear()}
                    >
                      <ChevronRight className={`w-4 h-4 ${calYear >= new Date().getFullYear() ? 'opacity-30' : ''}`} />
                    </button>
                  </div>

                  {period === 'monthly' ? (
                    <>
                      {/* Month grid */}
                      <div className="grid grid-cols-3 gap-2">
                        {MONTHS.map((m, i) => {
                          const isSelected = i === selectedMonth && calYear === selectedYear;
                          const isFuture = calYear > new Date().getFullYear() ||
                            (calYear === new Date().getFullYear() && i > new Date().getMonth());
                          return (
                            <button
                              key={m}
                              disabled={isFuture}
                              onClick={() => {
                                setSelectedMonth(i);
                                setSelectedYear(calYear);
                                setCalOpen(false);
                              }}
                              className={`py-2 rounded-lg text-sm font-medium transition-all ${isSelected
                                  ? 'bg-primary text-black font-bold shadow-md'
                                  : isFuture
                                    ? 'text-text-secondary/30 cursor-not-allowed'
                                    : 'text-text-secondary hover:bg-white/10 hover:text-text-main'
                                }`}
                            >
                              {m}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  ) : (
                    <>
                      {/* Year grid for yearly mode */}
                      <div className="grid grid-cols-3 gap-2">
                        {Array.from({ length: 9 }, (_, i) => calYear - 4 + i).map((yr) => {
                          const isSelected = yr === selectedYear;
                          const isFuture = yr > new Date().getFullYear();
                          return (
                            <button
                              key={yr}
                              disabled={isFuture}
                              onClick={() => {
                                setSelectedYear(yr);
                                setCalOpen(false);
                              }}
                              className={`py-2 rounded-lg text-sm font-medium transition-all ${isSelected
                                  ? 'bg-primary text-black font-bold shadow-md'
                                  : isFuture
                                    ? 'text-text-secondary/30 cursor-not-allowed'
                                    : 'text-text-secondary hover:bg-white/10 hover:text-text-main'
                                }`}
                            >
                              {yr}
                            </button>
                          );
                        })}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>

            {/* Download Button */}
            <button
              onClick={handleDownload}
              title="Download Report (CSV)"
              className="bg-white dark:bg-surface-dark border border-gray-200 dark:border-gray-700 p-2 rounded-lg text-text-main dark:text-white hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors shadow-sm"
            >
              <Download className="w-5 h-5" />
            </button>
          </div>
        </header>

        {/* Top Charts Section */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Income vs Expenses Bar Chart */}
          <div className="lg:col-span-2 bg-surface-light rounded-2xl p-6 shadow-sm border border-white/5 flex flex-col">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-lg font-bold text-text-main">Income vs Expenses</h3>
                <div className="flex items-baseline gap-2 mt-1">
                  <span className="text-3xl font-bold text-text-main">
                    ${period === 'monthly' ? data.savings.toLocaleString() : '54,000'}
                  </span>
                  <span className="text-sm text-text-secondary font-medium">Net savings</span>
                  <span className="text-primary bg-primary/10 px-2 py-0.5 rounded-full text-xs font-bold flex items-center gap-0.5">
                    <TrendingUp className="w-3 h-3" /> {period === 'monthly' ? data.growth : '+25%'}
                  </span>
                </div>
              </div>
              <div className="flex gap-2 text-xs font-medium bg-white/5 p-1 rounded-lg">
                <button
                  onClick={() => setPeriod('monthly')}
                  className={`px-3 py-1 rounded shadow-sm transition-all ${period === 'monthly' ? 'bg-primary text-black font-bold' : 'text-text-secondary hover:text-text-main'}`}
                >
                  Monthly
                </button>
                <button
                  onClick={() => setPeriod('yearly')}
                  className={`px-3 py-1 rounded shadow-sm transition-all ${period === 'yearly' ? 'bg-primary text-black font-bold' : 'text-text-secondary hover:text-text-main'}`}
                >
                  Yearly
                </button>
              </div>
            </div>

            {/* Legend */}
            <div className="flex gap-4 mb-4 text-xs">
              <span className="flex items-center gap-1.5 text-text-secondary">
                <span className="w-3 h-3 rounded-sm bg-primary/30 inline-block" /> Income
              </span>
              <span className="flex items-center gap-1.5 text-text-secondary">
                <span className="w-3 h-3 rounded-sm bg-primary inline-block" /> Expenses
              </span>
            </div>

            {/* Bar Chart */}
            <div className="flex-1 flex items-end justify-between gap-2 sm:gap-4 min-h-[240px] px-2 relative">
              <div className="absolute inset-0 flex flex-col justify-between pointer-events-none z-0">
                {[0, 1, 2, 3, 4].map((i) => (
                  <div key={i} className="border-t border-dashed border-white/10 w-full h-0" />
                ))}
              </div>

              {bars.map((bar, idx) => {
                const isLast = idx === bars.length - 1;
                return (
                  <div key={bar.label} className="group relative flex flex-col items-center gap-2 flex-1 z-10">
                    {/* Tooltip */}
                    <div className="absolute -top-12 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity bg-gray-900 text-white text-xs py-1.5 px-2.5 rounded-lg pointer-events-none whitespace-nowrap z-20 shadow-xl">
                      {bar.tooltip}
                    </div>
                    <div className="w-full flex gap-1 items-end justify-center h-[200px]">
                      <div
                        className="w-1/3 max-w-[20px] bg-primary/30 dark:bg-primary/20 rounded-t-sm group-hover:bg-primary/50 transition-all duration-500"
                        style={{ height: `${bar.incH}%` }}
                      />
                      <div
                        className={`w-1/3 max-w-[20px] bg-primary rounded-t-sm shadow-[0_4px_12px_rgba(19,236,91,0.2)] group-hover:scale-y-105 origin-bottom transition-all duration-500 ${isLast ? 'ring-2 ring-primary/20' : ''}`}
                        style={{ height: `${bar.expH}%` }}
                      />
                    </div>
                    <span className={`text-xs font-medium ${isLast ? 'font-bold text-text-main' : 'text-text-secondary dark:text-gray-400'}`}>
                      {bar.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Expense Breakdown Donut */}
          <div className="lg:col-span-1 bg-surface-light rounded-2xl p-6 shadow-sm border border-white/5 flex flex-col">
            <div className="mb-4">
              <h3 className="text-lg font-bold text-text-main">Expense Breakdown</h3>
              <p className="text-sm text-text-secondary">
                Total Spent:{' '}
                <span className="font-bold text-text-main">
                  ${period === 'monthly' ? data.expenses.toLocaleString() : '44,000'}
                </span>
              </p>
            </div>
            <div className="flex-1 flex flex-col items-center justify-center relative">
              <div
                className="relative size-48 rounded-full mb-6 group"
                style={{ background: 'conic-gradient(#13ec5b 0% 35%, #10b981 35% 60%, #059669 60% 80%, #047857 80% 100%)' }}
              >
                <div className="absolute inset-4 bg-surface-light rounded-full flex items-center justify-center flex-col z-10">
                  <span className="text-xs text-text-secondary font-medium">Top Spend</span>
                  <span className="text-xl font-bold text-text-main mt-1">Rent</span>
                  <span className="text-xs text-primary font-bold">35%</span>
                </div>
              </div>
              <div className="w-full grid grid-cols-2 gap-3">
                {[
                  { color: '#13ec5b', label: 'Rent', pct: '35%' },
                  { color: '#10b981', label: 'Food', pct: '25%' },
                  { color: '#059669', label: 'Travel', pct: '20%' },
                  { color: '#047857', label: 'Shopping', pct: '20%' },
                ].map((item) => (
                  <div key={item.label} className="flex items-center gap-2">
                    <span className="size-3 rounded-full flex-shrink-0" style={{ background: item.color }} />
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-text-main dark:text-gray-200">{item.label}</span>
                      <span className="text-[10px] text-text-secondary">{item.pct}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Budget Progress Section */}
        <section className="bg-surface-light rounded-2xl p-6 shadow-sm border border-white/5">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-text-main">Budget Progress</h3>
            <a href="#" className="text-primary hover:text-primary-dark text-sm font-bold flex items-center gap-1">
              View All <ArrowRight className="w-4 h-4" />
            </a>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
            {[
              { icon: <Home className="w-5 h-5" />, color: 'text-primary', bar: 'bg-primary', label: 'Housing', spent: period === 'monthly' ? data.expenses * 0.35 : data.expenses * 0.35 * 12, limit: period === 'monthly' ? data.expenses * 0.45 : data.expenses * 0.45 * 12, pct: 78 },
              { icon: <Utensils className="w-5 h-5" />, color: 'text-blue-500', bar: 'bg-blue-500', label: 'Food & Dining', spent: period === 'monthly' ? data.expenses * 0.25 : data.expenses * 0.25 * 12, limit: period === 'monthly' ? data.expenses * 0.33 : data.expenses * 0.33 * 12, pct: 75 },
              { icon: <Car className="w-5 h-5" />, color: 'text-orange-500', bar: 'bg-orange-500', label: 'Transport', spent: period === 'monthly' ? data.expenses * 0.20 : data.expenses * 0.20 * 12, limit: period === 'monthly' ? data.expenses * 0.22 : data.expenses * 0.22 * 12, pct: 90 },
              { icon: <Film className="w-5 h-5" />, color: 'text-purple-500', bar: 'bg-red-500', label: 'Entertainment', spent: period === 'monthly' ? data.expenses * 0.20 : data.expenses * 0.20 * 12, limit: period === 'monthly' ? data.expenses * 0.18 : data.expenses * 0.18 * 12, pct: 112, over: true },
            ].map((item) => (
              <div key={item.label} className="p-4 rounded-xl bg-white/5 border border-transparent hover:border-primary/20 transition-all">
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 bg-surface-light rounded-lg shadow-sm ${item.color}`}>{item.icon}</div>
                  <div>
                    <h4 className="font-bold text-sm text-text-main">{item.label}</h4>
                    <p className="text-xs text-text-secondary">Monthly Limit</p>
                  </div>
                </div>
                <div className="flex justify-between items-end mb-2">
                  <span className={`text-lg font-bold ${item.over ? 'text-red-500' : 'text-text-main'}`}>
                    ${Math.round(item.spent).toLocaleString()}
                  </span>
                  <span className="text-xs font-medium text-text-secondary">
                    of ${Math.round(item.limit).toLocaleString()}
                  </span>
                </div>
                <div className="w-full bg-white/10 rounded-full h-2 overflow-hidden">
                  <div
                    className={`${item.bar} h-2 rounded-full transition-all duration-500`}
                    style={{ width: `${Math.min(item.pct, 100)}%` }}
                  />
                </div>
                <p className={`text-xs mt-2 text-right font-bold ${item.over ? 'text-red-500' : 'text-text-secondary'}`}>
                  {item.over ? 'Over Budget!' : `${item.pct}% used`}
                </p>
              </div>
            ))}
          </div>
        </section>

      </div>
    </main>
  );
}
