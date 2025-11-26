import React, { useState } from 'react';
import { generateSql } from '../services/geminiService';
import { Database, Play, Copy, Check } from 'lucide-react';

const SqlLab: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [sql, setSql] = useState('');
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState(false);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setSql('');
    try {
      const result = await generateSql(prompt);
      setSql(result);
    } catch (error) {
      console.error(error);
      setSql('-- Error generating SQL. Please check your API key.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(sql);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="p-6 h-full flex flex-col max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 flex items-center gap-2">
          <Database className="w-6 h-6 text-indigo-600" />
          SQL Generator
        </h2>
        <p className="text-gray-500 mt-1">
          Describe your data question in plain English, and AI will generate the optimized SQL query for the `retail_sales` table.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 flex-1">
        {/* Input Section */}
        <div className="lg:col-span-1 space-y-4">
          <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
            <label className="block text-sm font-medium text-gray-700 mb-2">Natural Language Request</label>
            <textarea
              className="w-full h-40 p-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 resize-none text-sm"
              placeholder="e.g., Show me top 5 product categories by profit margin in the North region for 2023."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
            />
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className={`mt-4 w-full flex items-center justify-center gap-2 py-2 px-4 rounded-lg font-medium text-white transition-all
                ${loading || !prompt ? 'bg-gray-300 cursor-not-allowed' : 'bg-indigo-600 hover:bg-indigo-700 shadow-md hover:shadow-lg'}`}
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <Play className="w-4 h-4" /> Generate SQL
                </>
              )}
            </button>
          </div>

          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
            <h4 className="text-sm font-semibold text-blue-900 mb-2">Schema Info</h4>
            <ul className="text-xs text-blue-800 space-y-1 font-mono">
              <li>table: retail_sales</li>
              <li>- order_id (string)</li>
              <li>- category (string)</li>
              <li>- sales (float)</li>
              <li>- profit (float)</li>
              <li>- region (string)</li>
              <li>...</li>
            </ul>
          </div>
        </div>

        {/* Output Section */}
        <div className="lg:col-span-2 flex flex-col">
          <div className="bg-[#1e1e1e] rounded-xl shadow-lg border border-gray-700 flex flex-col flex-1 overflow-hidden">
            <div className="bg-[#2d2d2d] px-4 py-3 border-b border-gray-700 flex items-center justify-between">
              <span className="text-gray-400 text-xs font-mono">query.sql</span>
              {sql && (
                <button 
                  onClick={handleCopy}
                  className="text-gray-400 hover:text-white transition-colors flex items-center gap-1 text-xs"
                >
                  {copied ? <Check className="w-3 h-3 text-green-400" /> : <Copy className="w-3 h-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              )}
            </div>
            <div className="flex-1 p-4 overflow-auto">
              {sql ? (
                <pre className="font-mono text-sm text-green-400 whitespace-pre-wrap">{sql}</pre>
              ) : (
                <div className="h-full flex items-center justify-center text-gray-600 italic">
                  Waiting for generation...
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SqlLab;
