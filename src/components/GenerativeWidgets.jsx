import React from 'react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

// Mock data for charts
const data = [
    { name: 'Jan', value: 400 },
    { name: 'Feb', value: 300 },
    { name: 'Mar', value: 600 },
    { name: 'Apr', value: 800 },
    { name: 'May', value: 500 },
];

export const WeatherCard = ({ props }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700 w-full max-w-sm">
        <div className="flex justify-between items-center mb-4">
            <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">{props?.location || 'San Francisco'}</h3>
                <p className="text-slate-500 dark:text-slate-400">Today</p>
            </div>
            <div className="text-4xl font-bold text-sky-500">{props?.temperature || '72'}°</div>
        </div>
        <div className="grid grid-cols-3 gap-4 text-center">
            <div className="bg-slate-50 dark:bg-slate-900 p-2 rounded-lg">
                <p className="text-xs text-slate-500">Humidity</p>
                <p className="font-semibold">{props?.humidity || '45'}%</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900 p-2 rounded-lg">
                <p className="text-xs text-slate-500">Wind</p>
                <p className="font-semibold">{props?.wind || '12'}mph</p>
            </div>
            <div className="bg-slate-50 dark:bg-slate-900 p-2 rounded-lg">
                <p className="text-xs text-slate-500">Precip</p>
                <p className="font-semibold">{props?.precip || '0'}%</p>
            </div>
        </div>
    </div>
);

export const StockChart = ({ props }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700 w-full">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">{props?.symbol || 'AAPL'} Performance</h3>
        <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={props?.data || data}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                    <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                    <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                    <Tooltip
                        contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                        itemStyle={{ color: '#0f172a' }}
                    />
                    <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} activeDot={{ r: 8 }} />
                </LineChart>
            </ResponsiveContainer>
        </div>
    </div>
);

export const TodoList = ({ props }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-6 border border-slate-200 dark:border-slate-700 w-full max-w-md">
        <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4">Tasks</h3>
        <ul className="space-y-2">
            {(props?.items || ['Review Project', 'Update Docs', 'Team Meeting']).map((item, i) => (
                <li key={i} className="flex items-center gap-2 p-2 hover:bg-slate-50 dark:hover:bg-slate-700 rounded transition-colors cursor-pointer">
                    <input type="checkbox" className="rounded border-slate-300 text-sky-600 focus:ring-sky-600" defaultChecked={i === 0} />
                    <span className={i === 0 ? "line-through text-slate-400" : "text-slate-700 dark:text-slate-200"}>{item}</span>
                </li>
            ))}
        </ul>
    </div>
);

export const LoginForm = ({ props }) => (
    <div className="bg-white dark:bg-slate-800 rounded-xl shadow-lg p-8 border border-slate-200 dark:border-slate-700 w-full max-w-sm mx-auto">
        <h3 className="text-2xl font-bold text-center text-slate-900 dark:text-white mb-2">Welcome Back</h3>
        <p className="text-center text-slate-500 mb-6">Enter your credentials to access your account</p>
        <div className="space-y-4">
            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email</label>
                <input type="email" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none" placeholder="you@example.com" />
            </div>
            <div>
                <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Password</label>
                <input type="password" className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none" placeholder="••••••••" />
            </div>
            <button className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-2 rounded-lg transition-colors">
                Sign In
            </button>
        </div>
    </div>
);

export const WidgetRegistry = {
    WeatherCard,
    StockChart,
    TodoList,
    LoginForm
};
