import React, { useState } from 'react';
import { generateReport } from '../services/geminiService';
import { RetailTransaction } from '../types';
import { FileText, Download, Sparkles } from 'lucide-react';

interface InsightsReportProps {
  data: RetailTransaction[];
}

const InsightsReport: React.FC<InsightsReportProps> = ({ data }) => {
  const [report, setReport] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const handleGenerateReport = async () => {
    setLoading(true);
    try {
      const result = await generateReport(data);
      setReport(result);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-4xl mx-auto animate-in fade-in zoom-in-95 duration-500">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Automated Business Intelligence</h2>
        <p className="text-gray-500">Generate a comprehensive PDF-ready executive summary of your retail performance using Gemini Pro.</p>
        
        {!report && (
          <button
            onClick={handleGenerateReport}
            disabled={loading}
            className="mt-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-8 py-3 rounded-full font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 disabled:opacity-70 flex items-center gap-2 mx-auto"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                Analyzing Data...
              </span>
            ) : (
              <>
                <Sparkles className="w-5 h-5" /> Generate Strategic Report
              </>
            )}
          </button>
        )}
      </div>

      {report && (
        <div className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden">
          <div className="bg-gray-50 border-b border-gray-100 p-4 flex justify-between items-center">
            <div className="flex items-center gap-2 text-gray-700 font-medium">
              <FileText className="w-5 h-5 text-indigo-600" />
              <span>Executive_Summary_2023.md</span>
            </div>
            <button className="text-sm text-indigo-600 hover:text-indigo-800 font-medium flex items-center gap-1">
              <Download className="w-4 h-4" /> Download PDF
            </button>
          </div>
          <div className="p-8 prose prose-indigo max-w-none">
            {/* Simple Markdown rendering for demo purposes - in prod use a proper markdown library */}
            {report.split('\n').map((line, i) => {
               if (line.startsWith('## ')) return <h2 key={i} className="text-xl font-bold mt-6 mb-3 text-gray-800">{line.replace('## ', '')}</h2>;
               if (line.startsWith('### ')) return <h3 key={i} className="text-lg font-bold mt-4 mb-2 text-gray-800">{line.replace('### ', '')}</h3>;
               if (line.startsWith('- ')) return <li key={i} className="ml-4 list-disc text-gray-600">{line.replace('- ', '')}</li>;
               if (line.trim() === '') return <br key={i} />;
               return <p key={i} className="text-gray-600 leading-relaxed">{line}</p>;
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default InsightsReport;
