'use client';

import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, LineChart, Line } from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Zap, 
  DollarSign,
  Plus,
  Settings,
  Eye,
  BarChart3 
} from 'lucide-react';

const mockData = [
  { name: 'Jan', value: 400, users: 240 },
  { name: 'Feb', value: 300, users: 139 },
  { name: 'Mar', value: 200, users: 980 },
  { name: 'Apr', value: 278, users: 390 },
  { name: 'May', value: 189, users: 480 },
  { name: 'Jun', value: 239, users: 380 },
  { name: 'Jul', value: 349, users: 430 },
];

const apps = [
  {
    name: 'Try/beta',
    description: 'Your first visual modular platform your teams',
    status: 'Active',
    users: '$745.00',
    icon: <Zap className="w-5 h-5" />
  },
  {
    name: 'Cheng berry shared templates',
    description: 'Experience has now',
    status: 'Active', 
    users: null,
    icon: <Settings className="w-5 h-5" />
  },
  {
    name: 'Privy',
    description: 'From Blockchanges',
    status: 'Active',
    users: '$745.00',
    icon: <Users className="w-5 h-5" />
  },
  {
    name: 'Maven Press',
    description: 'Chain Group Sever',
    status: 'Active',
    users: '$824.16',
    icon: <BarChart3 className="w-5 h-5" />
  },
  {
    name: 'WalletConnect',
    description: 'From Blockchanges',
    status: 'Active',
    users: '$169.00',
    icon: <DollarSign className="w-5 h-5" />
  }
];

export function Dashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <div>
          <h1 className="text-display font-bold text-white mb-2">BaseCrafter</h1>
          <p className="text-white/70 text-lg">
            Build things, build life experiences in fale-ay mini-apps<br />
            and software overwhelance. For business app.
          </p>
        </div>
        <div className="floating-elements">
          {/* Floating geometric shapes */}
          <div className="absolute top-20 right-20 w-16 h-16 border-2 border-white/20 rounded-lg rotate-12 animate-pulse" />
          <div className="absolute top-32 right-32 w-8 h-8 bg-white/10 rounded rotate-45" />
          <div className="absolute top-16 right-48 w-4 h-4 bg-purple-400/30 rounded-full" />
        </div>
      </div>

      {/* Main Dashboard Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Data Visualization Card */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-white flex items-center justify-between">
              <span>Data Visualization</span>
              <TrendingUp className="w-5 h-5 text-green-400" />
            </CardTitle>
            <div className="text-2xl font-bold text-white">
              $ 193,806.00
              <span className="text-sm text-green-400 ml-2">↗</span>
            </div>
            <p className="text-white/60 text-sm">Today's statistics</p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm flex items-center">
                  <div className="w-3 h-3 bg-blue-500 rounded-full mr-2" />
                  Hubble Privy
                </span>
                <span className="text-white text-sm">52 ETH</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm flex items-center">
                  <div className="w-3 h-3 bg-purple-500 rounded-full mr-2" />
                  Wallet Swap
                </span>
                <span className="text-white text-sm">32 USDC</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm flex items-center">
                  <div className="w-3 h-3 bg-green-500 rounded-full mr-2" />
                  Multiple General
                </span>
                <span className="text-white text-sm">•</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Chart Card */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle className="text-white">Deployment</CardTitle>
            <div className="text-2xl font-bold text-white">
              $ 280004.04 
              <span className="text-sm text-red-400 ml-2">↗</span>
            </div>
            <p className="text-blue-400 text-sm cursor-pointer">Storage Increase</p>
          </CardHeader>
          <CardContent>
            <div className="h-32">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={mockData}>
                  <Area
                    type="monotone"
                    dataKey="value"
                    stroke="#6366f1"
                    fill="url(#colorGradient)"
                    strokeWidth={2}
                  />
                  <defs>
                    <linearGradient id="colorGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Apps List Card */}
        <Card className="lg:col-span-1">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-400 rounded-full" />
                <CardTitle className="text-white">Try/beta</CardTitle>
              </div>
              <Button variant="ghost" size="sm">
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <p className="text-white/70 text-sm">
              Be first or two app testimonials
            </p>
            <p className="text-white/60 text-sm">
              Your frontend should autobooting platform yours
              tween text leavening.
            </p>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {apps.slice(0, 3).map((app, index) => (
                <div key={index} className="flex items-center justify-between p-3 bg-white/5 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-blue-500 rounded-lg flex items-center justify-center text-white">
                      {app.icon}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{app.name}</p>
                      {app.users && (
                        <p className="text-green-400 text-xs">{app.users}</p>
                      )}
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Metrics Card */}
        <Card>
          <CardHeader>
            <CardTitle className="text-white">Analytics Overview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">142</div>
                <div className="text-white/60 text-sm">Active Apps</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-white">1.2K</div>
                <div className="text-white/60 text-sm">Total Users</div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card>
          <CardHeader>
            <CardTitle className="text-white">Quick Actions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="gradient" className="h-12">
                <Plus className="w-4 h-4 mr-2" />
                New App
              </Button>
              <Button variant="secondary" className="h-12">
                <Settings className="w-4 h-4 mr-2" />
                Settings
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
