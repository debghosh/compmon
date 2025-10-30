import React, { useState } from 'react';
import { Plus, Trash2, Edit2, Save, X, Target, Globe, Code, Brain, Settings, ChevronDown, ChevronUp } from 'lucide-react';

const AdminPage = ({ onBack }) => {
  const [sources, setSources] = useState([
    {
      id: 1,
      name: 'TechCorp',
      url: 'https://techcorp.com/pricing',
      pageType: 'pricing',
      checkFrequency: 60,
      monitoringRules: [
        {
          id: 1,
          type: 'element',
          selector: '.price-enterprise',
          elementName: 'Enterprise Plan Price',
          condition: 'changes',
          threshold: null,
          description: 'Monitor any changes to enterprise pricing'
        },
        {
          id: 2,
          type: 'element',
          selector: 'h1.plan-name',
          elementName: 'Plan Names',
          condition: 'changes',
          threshold: null,
          description: 'Track if they add/remove pricing tiers'
        }
      ],
      naturalLanguageRule: 'Alert me if enterprise pricing drops below $800/month or if they add a new pricing tier'
    },
    {
      id: 2,
      name: 'CloudStart',
      url: 'https://cloudstart.io/products',
      pageType: 'product',
      checkFrequency: 120,
      monitoringRules: [
        {
          id: 1,
          type: 'element',
          selector: '.feature-list',
          elementName: 'Product Features',
          condition: 'changes',
          threshold: null,
          description: 'Monitor feature additions or removals'
        }
      ],
      naturalLanguageRule: 'Notify me when they announce any AI-related features or mention machine learning'
    }
  ]);

  const [editingSource, setEditingSource] = useState(null);
  const [showAddSource, setShowAddSource] = useState(false);
  const [expandedSource, setExpandedSource] = useState(null);

  const [newSource, setNewSource] = useState({
    name: '',
    url: '',
    pageType: 'pricing',
    checkFrequency: 60,
    monitoringRules: [],
    naturalLanguageRule: ''
  });

  const [newRule, setNewRule] = useState({
    type: 'element',
    selector: '',
    elementName: '',
    condition: 'changes',
    threshold: null,
    description: ''
  });

  const pageTypes = ['pricing', 'product', 'blog', 'features', 'team', 'about', 'custom'];
  const conditionTypes = [
    { value: 'changes', label: 'Changes' },
    { value: 'increases', label: 'Increases' },
    { value: 'decreases', label: 'Decreases' },
    { value: 'above', label: 'Goes Above' },
    { value: 'below', label: 'Goes Below' },
    { value: 'contains', label: 'Contains Text' },
    { value: 'not_contains', label: 'Does Not Contain' }
  ];

  const handleAddSource = () => {
    if (newSource.name && newSource.url) {
      const source = {
        ...newSource,
        id: Date.now(),
        monitoringRules: [],
      };
      setSources([...sources, source]);
      setNewSource({
        name: '',
        url: '',
        pageType: 'pricing',
        checkFrequency: 60,
        monitoringRules: [],
        naturalLanguageRule: ''
      });
      setShowAddSource(false);
    }
  };

  const handleDeleteSource = (id) => {
    setSources(sources.filter(s => s.id !== id));
  };

  const handleAddRule = (sourceId) => {
    if (newRule.elementName && (newRule.selector || newRule.type === 'natural')) {
      const rule = {
        ...newRule,
        id: Date.now()
      };
      
      setSources(sources.map(s => 
        s.id === sourceId 
          ? { ...s, monitoringRules: [...s.monitoringRules, rule] }
          : s
      ));
      
      setNewRule({
        type: 'element',
        selector: '',
        elementName: '',
        condition: 'changes',
        threshold: null,
        description: ''
      });
    }
  };

  const handleDeleteRule = (sourceId, ruleId) => {
    setSources(sources.map(s => 
      s.id === sourceId 
        ? { ...s, monitoringRules: s.monitoringRules.filter(r => r.id !== ruleId) }
        : s
    ));
  };

  const handleUpdateNaturalLanguageRule = (sourceId, rule) => {
    setSources(sources.map(s => 
      s.id === sourceId 
        ? { ...s, naturalLanguageRule: rule }
        : s
    ));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <button
                onClick={onBack}
                className="px-4 py-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all"
              >
                ← Back to Dashboard
              </button>
              <Settings className="w-8 h-8 text-blue-400" />
              <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
                Admin Panel
              </h1>
            </div>
            <p className="text-slate-400">Configure monitoring sources and rules</p>
          </div>
          <button
            onClick={() => setShowAddSource(true)}
            className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 rounded-lg font-semibold transition-all"
          >
            <Plus className="w-5 h-5" />
            Add Source
          </button>
        </div>

        {/* Add Source Modal */}
        {showAddSource && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-6">
            <div className="bg-slate-800 rounded-lg border border-slate-700 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 border-b border-slate-700 flex items-center justify-between">
                <h2 className="text-2xl font-bold">Add New Source</h2>
                <button
                  onClick={() => setShowAddSource(false)}
                  className="text-slate-400 hover:text-white"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
              
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-semibold mb-2">Competitor Name</label>
                  <input
                    type="text"
                    value={newSource.name}
                    onChange={(e) => setNewSource({ ...newSource, name: e.target.value })}
                    placeholder="e.g., TechCorp"
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">URL to Monitor</label>
                  <input
                    type="url"
                    value={newSource.url}
                    onChange={(e) => setNewSource({ ...newSource, url: e.target.value })}
                    placeholder="https://competitor.com/pricing"
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold mb-2">Page Type</label>
                    <select
                      value={newSource.pageType}
                      onChange={(e) => setNewSource({ ...newSource, pageType: e.target.value })}
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
                    >
                      {pageTypes.map(type => (
                        <option key={type} value={type}>{type}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Check Frequency (minutes)</label>
                    <input
                      type="number"
                      value={newSource.checkFrequency}
                      onChange={(e) => setNewSource({ ...newSource, checkFrequency: parseInt(e.target.value) })}
                      min="5"
                      className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-2">Natural Language Rule (Optional)</label>
                  <textarea
                    value={newSource.naturalLanguageRule}
                    onChange={(e) => setNewSource({ ...newSource, naturalLanguageRule: e.target.value })}
                    placeholder="Describe what you want to monitor in plain English. E.g., 'Alert me if their enterprise price drops below $800 or if they add AI features'"
                    rows="3"
                    className="w-full px-4 py-2 bg-slate-700 border border-slate-600 rounded-lg focus:outline-none focus:border-blue-500"
                  />
                  <p className="text-xs text-slate-400 mt-1">AI will interpret this rule and monitor accordingly</p>
                </div>
              </div>

              <div className="p-6 border-t border-slate-700 flex gap-3">
                <button
                  onClick={handleAddSource}
                  className="flex-1 px-6 py-3 bg-blue-600 hover:bg-blue-500 rounded-lg font-semibold transition-all"
                >
                  Add Source
                </button>
                <button
                  onClick={() => setShowAddSource(false)}
                  className="px-6 py-3 bg-slate-700 hover:bg-slate-600 rounded-lg font-semibold transition-all"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Sources List */}
        <div className="space-y-4">
          {sources.map((source) => (
            <div key={source.id} className="bg-slate-800/50 backdrop-blur-sm rounded-lg border border-slate-700 overflow-hidden">
              {/* Source Header */}
              <div className="p-6 border-b border-slate-700">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Globe className="w-5 h-5 text-blue-400" />
                      <h3 className="text-xl font-bold">{source.name}</h3>
                      <span className="px-2 py-1 bg-slate-700 rounded text-xs">{source.pageType}</span>
                    </div>
                    <p className="text-sm text-slate-400 mb-2 font-mono">{source.url}</p>
                    <div className="flex items-center gap-4 text-sm text-slate-400">
                      <span>Check every {source.checkFrequency} min</span>
                      <span>•</span>
                      <span>{source.monitoringRules.length} rules configured</span>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setExpandedSource(expandedSource === source.id ? null : source.id)}
                      className="p-2 bg-slate-700 hover:bg-slate-600 rounded-lg transition-all"
                    >
                      {expandedSource === source.id ? (
                        <ChevronUp className="w-5 h-5" />
                      ) : (
                        <ChevronDown className="w-5 h-5" />
                      )}
                    </button>
                    <button
                      onClick={() => handleDeleteSource(source.id)}
                      className="p-2 bg-red-900/30 hover:bg-red-900/50 rounded-lg transition-all text-red-400"
                    >
                      <Trash2 className="w-5 h-5" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Expanded Content */}
              {expandedSource === source.id && (
                <div className="p-6 space-y-6">
                  {/* Natural Language Rule */}
                  <div className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                    <div className="flex items-center gap-2 mb-3">
                      <Brain className="w-5 h-5 text-purple-400" />
                      <h4 className="font-semibold text-purple-400">Natural Language Rule</h4>
                    </div>
                    <textarea
                      value={source.naturalLanguageRule}
                      onChange={(e) => handleUpdateNaturalLanguageRule(source.id, e.target.value)}
                      placeholder="Describe monitoring rules in plain English..."
                      rows="3"
                      className="w-full px-4 py-2 bg-slate-800 border border-slate-600 rounded-lg focus:outline-none focus:border-purple-500 text-sm"
                    />
                    <p className="text-xs text-slate-400 mt-2">
                      💡 Example: "Alert me if pricing changes by more than 10%, or if they mention 'AI' or 'machine learning' in new features"
                    </p>
                  </div>

                  {/* Element-Based Rules */}
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <Target className="w-5 h-5 text-blue-400" />
                        <h4 className="font-semibold">Element-Based Rules</h4>
                      </div>
                    </div>

                    {/* Existing Rules */}
                    <div className="space-y-3 mb-4">
                      {source.monitoringRules.map((rule) => (
                        <div key={rule.id} className="bg-slate-900/50 rounded-lg p-4 border border-slate-700">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <Code className="w-4 h-4 text-blue-400" />
                                <span className="font-semibold">{rule.elementName}</span>
                              </div>
                              <p className="text-xs font-mono text-slate-400 mb-2">{rule.selector}</p>
                              <div className="flex items-center gap-2 text-sm">
                                <span className="px-2 py-1 bg-slate-700 rounded text-xs">
                                  {conditionTypes.find(c => c.value === rule.condition)?.label}
                                </span>
                                {rule.threshold && (
                                  <span className="text-slate-400">→ {rule.threshold}</span>
                                )}
                              </div>
                              {rule.description && (
                                <p className="text-xs text-slate-400 mt-2">{rule.description}</p>
                              )}
                            </div>
                            <button
                              onClick={() => handleDeleteRule(source.id, rule.id)}
                              className="p-1 text-red-400 hover:bg-red-900/30 rounded"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Add New Rule */}
                    <div className="bg-slate-900/30 rounded-lg p-4 border border-slate-600 border-dashed">
                      <h5 className="text-sm font-semibold mb-3">Add New Rule</h5>
                      
                      <div className="space-y-3">
                        <div>
                          <label className="block text-xs font-semibold mb-1 text-slate-400">Element Name</label>
                          <input
                            type="text"
                            value={newRule.elementName}
                            onChange={(e) => setNewRule({ ...newRule, elementName: e.target.value })}
                            placeholder="e.g., Enterprise Price"
                            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1 text-slate-400">CSS Selector</label>
                          <input
                            type="text"
                            value={newRule.selector}
                            onChange={(e) => setNewRule({ ...newRule, selector: e.target.value })}
                            placeholder=".price-enterprise or #pricing-table h2"
                            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-sm font-mono focus:outline-none focus:border-blue-500"
                          />
                          <p className="text-xs text-slate-500 mt-1">Use browser DevTools to find CSS selectors</p>
                        </div>

                        <div className="grid grid-cols-2 gap-3">
                          <div>
                            <label className="block text-xs font-semibold mb-1 text-slate-400">Condition</label>
                            <select
                              value={newRule.condition}
                              onChange={(e) => setNewRule({ ...newRule, condition: e.target.value })}
                              className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-sm focus:outline-none focus:border-blue-500"
                            >
                              {conditionTypes.map(type => (
                                <option key={type.value} value={type.value}>{type.label}</option>
                              ))}
                            </select>
                          </div>

                          <div>
                            <label className="block text-xs font-semibold mb-1 text-slate-400">Threshold (optional)</label>
                            <input
                              type="text"
                              value={newRule.threshold || ''}
                              onChange={(e) => setNewRule({ ...newRule, threshold: e.target.value })}
                              placeholder="e.g., 500 or AI"
                              className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-sm focus:outline-none focus:border-blue-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-xs font-semibold mb-1 text-slate-400">Description (optional)</label>
                          <input
                            type="text"
                            value={newRule.description}
                            onChange={(e) => setNewRule({ ...newRule, description: e.target.value })}
                            placeholder="What should this rule track?"
                            className="w-full px-3 py-2 bg-slate-800 border border-slate-600 rounded text-sm focus:outline-none focus:border-blue-500"
                          />
                        </div>

                        <button
                          onClick={() => handleAddRule(source.id)}
                          className="w-full px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded text-sm font-semibold transition-all"
                        >
                          Add Rule
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}

          {sources.length === 0 && (
            <div className="bg-slate-800/30 backdrop-blur-sm rounded-lg p-12 border border-slate-700 text-center">
              <Globe className="w-16 h-16 mx-auto mb-4 opacity-50 text-slate-400" />
              <p className="text-lg text-slate-400 mb-2">No sources configured yet</p>
              <p className="text-sm text-slate-500">Click "Add Source" to start monitoring competitors</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminPage;