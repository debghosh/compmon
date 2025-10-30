import React, { useState, useEffect } from 'react';
import { Bell, TrendingDown, Zap, Users, DollarSign, Package, MessageSquare, CheckCircle, AlertTriangle, AlertCircle, Settings } from 'lucide-react';
import AdminPage from './AdminPage';

const CompetitorMonitorDemo = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const [activeTab, setActiveTab] = useState('live');
  const [showAdmin, setShowAdmin] = useState(false);
  const [monitoring, setMonitoring] = useState(true);
  const [alerts, setAlerts] = useState([]);
  const [detectedChanges, setDetectedChanges] = useState([]);
  const [scanProgress, setScanProgress] = useState(0);
  const [currentScan, setCurrentScan] = useState('');

  // Simulated competitors being monitored
  const competitors = [
    { name: 'TechCorp', url: 'techcorp.com/pricing', type: 'pricing', status: 'active' },
    { name: 'CloudStart', url: 'cloudstart.io/products', type: 'product', status: 'active' },
    { name: 'DataFlow', url: 'dataflow.com/blog', type: 'blog', status: 'active' },
    { name: 'SecureNet', url: 'securenet.io/features', type: 'features', status: 'active' },
    { name: 'FastAPI Co', url: 'fastapi.co/pricing', type: 'pricing', status: 'active' },
  ];

  // Example changes that will be "detected"
  const exampleChanges = [
    {
      id: 1,
      competitor: 'TechCorp',
      pageType: 'pricing',
      severity: 9,
      category: 'pricing_change',
      title: 'Major Price Drop on Enterprise Plan',
      description: 'Enterprise plan reduced from $999/mo to $699/mo (30% decrease)',
      implications: 'Aggressive market share strategy detected. TechCorp is making a significant move to capture mid-market customers. This directly impacts our positioning in the $500-1000/month segment.',
      actions: [
        'Conduct immediate pricing analysis',
        'Survey current customers about price sensitivity',
        'Review competitive positioning',
        'Prepare strategic response within 2 weeks'
      ],
      timestamp: new Date(Date.now() - 300000),
      diffSummary: '3 pricing tiers updated, 2 new features added',
      shouldAlert: true
    },
    {
      id: 2,
      competitor: 'CloudStart',
      pageType: 'product',
      severity: 8,
      category: 'product_launch',
      title: 'New AI Features Announced',
      description: 'Launched "CloudAI Assistant" - AI-powered data analysis tool',
      implications: 'Direct competition to our analytics features. They are positioning AI as a core differentiator. Early reviews suggest strong technical capabilities.',
      actions: [
        'Evaluate their AI features against our roadmap',
        'Accelerate our AI feature development',
        'Prepare competitive messaging',
        'Brief sales team on differentiation points'
      ],
      timestamp: new Date(Date.now() - 600000),
      diffSummary: 'New product page created, 8 new features listed',
      shouldAlert: true
    },
    {
      id: 3,
      competitor: 'SecureNet',
      pageType: 'team',
      severity: 7,
      category: 'team_change',
      title: 'New VP of Sales Hired',
      description: 'Hired Sarah Chen as VP of Sales (formerly at Enterprise Corp)',
      implications: 'Enterprise sales push likely. Sarah Chen has strong Fortune 500 connections. Expect aggressive enterprise outreach in Q1 2025.',
      actions: [
        'Monitor their enterprise messaging',
        'Strengthen relationships with key accounts',
        'Review our enterprise value proposition',
        'Watch for changes in their sales strategy'
      ],
      timestamp: new Date(Date.now() - 900000),
      diffSummary: 'Leadership page updated, new executive bio added',
      shouldAlert: true
    },
    {
      id: 4,
      competitor: 'DataFlow',
      pageType: 'blog',
      severity: 6,
      category: 'content_marketing',
      title: 'Published Enterprise Security Whitepaper',
      description: 'New whitepaper: "Zero-Trust Architecture for Modern Data Pipelines"',
      implications: 'Positioning for enterprise security concerns. This addresses a common objection in enterprise sales. High-quality content that will boost their SEO and credibility.',
      actions: [
        'Review the whitepaper for competitive insights',
        'Consider our own security positioning',
        'Update competitive battlecards',
        'Create response content if needed'
      ],
      timestamp: new Date(Date.now() - 1200000),
      diffSummary: 'New blog post (3,500 words), 5 infographics added',
      shouldAlert: false
    },
    {
      id: 5,
      competitor: 'FastAPI Co',
      pageType: 'pricing',
      severity: 5,
      category: 'pricing_change',
      title: 'New Startup Tier Introduced',
      description: 'Launched $49/mo "Startup" tier with limited features',
      implications: 'Targeting early-stage companies with aggressive entry pricing. This could capture customers before they reach our ideal customer profile, creating future competitive pressure.',
      actions: [
        'Evaluate impact on our funnel',
        'Consider freemium strategy',
        'Monitor conversion rates',
        'Review pricing tiers'
      ],
      timestamp: new Date(Date.now() - 1800000),
      diffSummary: 'New pricing tier added, feature matrix updated',
      shouldAlert: false
    }
  ];

  // Simulate monitoring cycle
  useEffect(() => {
    const timeInterval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timeInterval);
  }, []);

  // Simulate scanning process
  useEffect(() => {
    if (!monitoring) return;

    const scanInterval = setInterval(() => {
      // Simulate scanning progress
      const scanCycle = () => {
        let progress = 0;
        let competitorIndex = 0;

        const progressInterval = setInterval(() => {
          if (competitorIndex < competitors.length) {
            setCurrentScan(`Scanning ${competitors[competitorIndex].name}...`);
            progress += 20;
            setScanProgress(progress);
            competitorIndex++;
          } else {
            setScanProgress(100);
            setCurrentScan('Scan complete. Analyzing changes...');
            
            setTimeout(() => {
              setScanProgress(0);
              setCurrentScan('');
              
              // Randomly "detect" a change (30% chance)
              if (Math.random() > 0.7 && exampleChanges.length > detectedChanges.length) {
                const newChange = exampleChanges[detectedChanges.length];
                setDetectedChanges(prev => [newChange, ...prev]);
                
                if (newChange.shouldAlert) {
                  setAlerts(prev => [{
                    id: Date.now(),
                    change: newChange,
                    timestamp: new Date(),
                    read: false
                  }, ...prev]);
                }
              }
            }, 2000);
            
            clearInterval(progressInterval);
          }
        }, 800);
      };

      scanCycle();
    }, 20000); // Scan every 20 seconds for demo

    return () => clearInterval(scanInterval);
  }, [monitoring, detectedChanges.length]);

  const getSeverityColor = (severity) => {
    if (severity >= 9) return 'bg-red-600';
    if (severity >= 7) return 'bg-orange-500';
    if (severity >= 4) return 'bg-yellow-500';
    return 'bg-blue-500';
  };

  const getSeverityIcon = (severity) => {
    if (severity >= 9) return <AlertCircle className="w-5 h-5" />;
    if (severity >= 7) return <AlertTriangle className="w-5 h-5" />;
    return <Bell className="w-5 h-5" />;
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'pricing_change': return <DollarSign className="w-4 h-4" />;
      case 'product_launch': return <Package className="w-4 h-4" />;
      case 'team_change': return <Users className="w-4 h-4" />;
      case 'content_marketing': return <MessageSquare className="w-4 h-4" />;
      default: return <Zap className="w-4 h-4" />;
    }
  };

  return (
    <>
      {showAdmin ? (
        <AdminPage onBack={() => setShowAdmin(false)} />
      ) : (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      {/* Header */}
      <div className="max-w-7xl mx-auto mb-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
              Competitor Monitor Agent
            </h1>
            <p className="text-slate-400">Autonomous competitive intelligence powered by AI</p>
          </div>
          <div className="text-right">
            <button
              onClick={() => setShowAdmin(true)}
              className="mb-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all flex items-center gap-2 ml-auto"
            >
              <Settings className="w-4 h-4" />
              Admin
            </button>
            <div className="text-sm text-slate-400 mb-1">Current Time</div>
            <div className="text-2xl font-mono">{currentTime.toLocaleTimeString()}</div>
          </div>
        </div>

        {/* Status Bar */}
        <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-4 border border-slate-700">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full ${monitoring ? 'bg-green-500 animate-pulse' : 'bg-gray-500'}`}></div>
                <span className="font-semibold">{monitoring ? 'Monitoring Active' : 'Paused'}</span>
              </div>
              <div className="text-slate-400">|</div>
              <div className="text-sm text-slate-400">
                {competitors.length} competitors tracked
              </div>
              <div className="text-slate-400">|</div>
              <div className="text-sm text-slate-400">
                {detectedChanges.length} changes detected
              </div>
              <div className="text-slate-400">|</div>
              <div className="text-sm text-slate-400">
                {alerts.length} alerts sent
              </div>
            </div>
            <button
              onClick={() => setMonitoring(!monitoring)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                monitoring 
                  ? 'bg-orange-600 hover:bg-orange-700' 
                  : 'bg-green-600 hover:bg-green-700'
              }`}
            >
              {monitoring ? 'Pause' : 'Resume'} Monitoring
            </button>
          </div>
          
          {/* Scan Progress */}
          {scanProgress > 0 && (
            <div className="mt-3">
              <div className="flex items-center justify-between mb-1 text-sm">
                <span className="text-slate-300">{currentScan}</span>
                <span className="text-slate-400">{scanProgress}%</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
                <div 
                  className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 transition-all duration-300 rounded-full"
                  style={{ width: `${scanProgress}%` }}
                ></div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="max-w-7xl mx-auto">
        {/* Tabs */}
        <div className="flex gap-2 mb-6">
          <button
            onClick={() => setActiveTab('live')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'live'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            Live Feed
          </button>
          <button
            onClick={() => setActiveTab('alerts')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all relative ${
              activeTab === 'alerts'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            Alerts
            {alerts.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                {alerts.length}
              </span>
            )}
          </button>
          <button
            onClick={() => setActiveTab('competitors')}
            className={`px-6 py-3 rounded-lg font-semibold transition-all ${
              activeTab === 'competitors'
                ? 'bg-blue-600 text-white'
                : 'bg-slate-800/50 text-slate-400 hover:bg-slate-700/50'
            }`}
          >
            Competitors
          </button>
        </div>

        {/* Live Feed Tab */}
        {activeTab === 'live' && (
          <div className="space-y-4">
            {detectedChanges.length === 0 ? (
              <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg p-12 border border-slate-700 text-center">
                <div className="text-slate-400 mb-4">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-lg">No changes detected yet</p>
                  <p className="text-sm mt-2">The agent is actively monitoring competitor sites...</p>
                </div>
              </div>
            ) : (
              detectedChanges.map((change) => (
                <div key={change.id} className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 overflow-hidden hover:border-blue-500/50 transition-all">
                  {/* Header */}
                  <div className="p-6 border-b border-slate-700">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center gap-3">
                        <div className={`${getSeverityColor(change.severity)} p-2 rounded-lg`}>
                          {getSeverityIcon(change.severity)}
                        </div>
                        <div>
                          <h3 className="text-xl font-bold mb-1">{change.title}</h3>
                          <div className="flex items-center gap-3 text-sm text-slate-400">
                            <span className="font-semibold text-blue-400">{change.competitor}</span>
                            <span>•</span>
                            <span>{change.pageType}</span>
                            <span>•</span>
                            <span>{change.timestamp.toLocaleTimeString()}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${getSeverityColor(change.severity)} bg-opacity-20`}>
                          Severity: {change.severity}/10
                        </span>
                        <span className="px-3 py-1 rounded-full text-xs font-semibold bg-slate-700 flex items-center gap-1">
                          {getCategoryIcon(change.category)}
                          {change.category.replace('_', ' ')}
                        </span>
                      </div>
                    </div>
                    <p className="text-slate-300 mb-2">{change.description}</p>
                    <p className="text-xs text-slate-500">{change.diffSummary}</p>
                  </div>

                  {/* AI Analysis */}
                  <div className="p-6 bg-slate-900/50">
                    <div className="flex items-center gap-2 mb-3">
                      <Zap className="w-4 h-4 text-purple-400" />
                      <h4 className="font-semibold text-purple-400">AI Analysis</h4>
                    </div>
                    
                    <div className="space-y-4">
                      <div>
                        <h5 className="font-semibold mb-2 text-sm text-slate-300">Implications</h5>
                        <p className="text-slate-400 text-sm leading-relaxed">{change.implications}</p>
                      </div>

                      <div>
                        <h5 className="font-semibold mb-2 text-sm text-slate-300">Recommended Actions</h5>
                        <ul className="space-y-2">
                          {change.actions.map((action, idx) => (
                            <li key={idx} className="flex items-start gap-2 text-sm text-slate-400">
                              <span className="text-blue-400 mt-0.5">▸</span>
                              <span>{action}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>

                  {/* Footer */}
                  {change.shouldAlert && (
                    <div className="px-6 py-3 bg-blue-900/20 border-t border-blue-900/50 flex items-center gap-2 text-sm text-blue-300">
                      <Bell className="w-4 h-4" />
                      <span>Alert sent to team via Slack and Email</span>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Alerts Tab */}
        {activeTab === 'alerts' && (
          <div className="space-y-4">
            {alerts.length === 0 ? (
              <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg p-12 border border-slate-700 text-center">
                <Bell className="w-16 h-16 mx-auto mb-4 opacity-50 text-slate-400" />
                <p className="text-lg text-slate-400">No alerts yet</p>
                <p className="text-sm text-slate-500 mt-2">High-priority changes will appear here</p>
              </div>
            ) : (
              alerts.map((alert) => (
                <div key={alert.id} className="bg-gradient-to-r from-red-900/20 to-orange-900/20 backdrop-blur-sm rounded-lg border border-red-900/50 p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-red-600 p-3 rounded-lg">
                      <Bell className="w-6 h-6" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">{alert.change.title}</h3>
                        <span className="text-xs text-slate-400">{alert.timestamp.toLocaleString()}</span>
                      </div>
                      <p className="text-slate-300 mb-3">{alert.change.description}</p>
                      <div className="flex items-center gap-4 text-sm">
                        <span className="text-red-400 font-semibold">Severity: {alert.change.severity}/10</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-400">{alert.change.competitor}</span>
                        <span className="text-slate-400">•</span>
                        <span className="text-slate-400">Sent via Slack, Email</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Competitors Tab */}
        {activeTab === 'competitors' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {competitors.map((competitor, idx) => (
              <div key={idx} className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xl font-bold">{competitor.name}</h3>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></div>
                    <span className="text-xs text-green-400">Active</span>
                  </div>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">URL</span>
                    <span className="text-slate-300 font-mono text-xs">{competitor.url}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Page Type</span>
                    <span className="px-2 py-1 bg-slate-700 rounded text-xs">{competitor.type}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Check Frequency</span>
                    <span className="text-slate-300">Every 60 min</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-slate-400">Last Check</span>
                    <span className="text-slate-300">{Math.floor(Math.random() * 30)} min ago</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      </div>
    )}
    </>
  );
};

export default CompetitorMonitorDemo;