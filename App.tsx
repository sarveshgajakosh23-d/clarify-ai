
import React, { useState, useEffect, useCallback } from 'react';
import { Patient, RiskLevel } from './types';
import { MOCK_PATIENTS } from './data/mockData';
import { assessPatientRisk } from './services/geminiService';
import RiskBadge from './components/RiskBadge';
import VitalChart from './components/VitalChart';
import { 
  Activity, 
  Users, 
  AlertTriangle, 
  Clock, 
  ChevronRight, 
  Search, 
  ShieldAlert, 
  BrainCircuit, 
  Stethoscope,
  Info,
  ChevronLeft
} from 'lucide-react';

const App: React.FC = () => {
  const [patients, setPatients] = useState<Patient[]>(MOCK_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState('');

  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  const runAssessment = async (id: string) => {
    const patient = patients.find(p => p.id === id);
    if (!patient) return;

    setLoading(true);
    try {
      const assessment = await assessPatientRisk(patient);
      setPatients(prev => prev.map(p => 
        p.id === id ? { 
          ...p, 
          currentAssessment: { 
            lastUpdated: new Date().toLocaleTimeString(),
            ...assessment 
          } 
        } : p
      ));
    } catch (err) {
      console.error("Failed to assess:", err);
      alert("AI Assessment failed. Please check console/API key.");
    } finally {
      setLoading(false);
    }
  };

  const filteredPatients = patients.filter(p => 
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    p.ward.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="bg-blue-600 p-2 rounded-lg text-white">
            <ShieldAlert size={24} />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-tight text-slate-900">CLARiFY-AI</h1>
            <p className="text-xs font-medium text-slate-500 uppercase tracking-widest">Early Warning System</p>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search patients, wards..." 
              className="pl-10 pr-4 py-2 bg-slate-100 rounded-full border-none focus:ring-2 focus:ring-blue-500 w-64 text-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="flex items-center gap-2 bg-blue-50 px-3 py-1.5 rounded-full border border-blue-100">
            <Users size={16} className="text-blue-600" />
            <span className="text-sm font-semibold text-blue-700">{patients.length} Active</span>
          </div>
        </div>
      </header>

      <main className="flex-1 flex overflow-hidden">
        {/* Sidebar / Patient List */}
        <div className={`w-full md:w-80 lg:w-96 border-r border-slate-200 bg-white flex flex-col ${selectedPatientId ? 'hidden md:flex' : 'flex'}`}>
          <div className="p-4 border-b border-slate-100 bg-slate-50/50">
            <h2 className="text-sm font-semibold text-slate-600 flex items-center gap-2">
              <Activity size={16} /> Patient Dashboard
            </h2>
          </div>
          <div className="flex-1 overflow-y-auto divide-y divide-slate-100">
            {filteredPatients.map(patient => (
              <button
                key={patient.id}
                onClick={() => setSelectedPatientId(patient.id)}
                className={`w-full text-left p-4 transition-colors hover:bg-slate-50 flex items-center justify-between ${selectedPatientId === patient.id ? 'bg-blue-50/50 border-r-4 border-blue-500' : ''}`}
              >
                <div className="space-y-1">
                  <div className="font-semibold text-slate-900">{patient.name}</div>
                  <div className="text-xs text-slate-500 flex items-center gap-2 uppercase font-medium">
                    {patient.ward} • Bed {patient.bed}
                  </div>
                  <div className="pt-1">
                    <RiskBadge 
                      level={patient.currentAssessment?.predictions[0]?.level} 
                      score={patient.currentAssessment?.predictions[0]?.score}
                      size="sm" 
                    />
                  </div>
                </div>
                <ChevronRight size={20} className="text-slate-300" />
              </button>
            ))}
          </div>
        </div>

        {/* Detail View */}
        <div className={`flex-1 overflow-y-auto bg-slate-50 ${!selectedPatientId ? 'hidden md:flex flex-col items-center justify-center p-12 text-center' : 'p-6'}`}>
          {!selectedPatient ? (
            <div className="max-w-md space-y-4">
              <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-blue-600 mb-6">
                <BrainCircuit size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-800">Select a patient for analysis</h3>
              <p className="text-slate-500">CLARiFY-AI will analyze longitudinal vitals and clinical notes to predict deterioration risk levels.</p>
            </div>
          ) : (
            <div className="max-w-6xl mx-auto space-y-6">
              {/* Back button for mobile */}
              <button 
                onClick={() => setSelectedPatientId(null)}
                className="md:hidden flex items-center gap-2 text-blue-600 font-medium mb-4"
              >
                <ChevronLeft size={20} /> Back to List
              </button>

              {/* Patient Profile Header */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <div className="flex items-center gap-4">
                  <div className="bg-slate-100 w-16 h-16 rounded-full flex items-center justify-center text-slate-400 font-bold text-2xl">
                    {selectedPatient.name[0]}
                  </div>
                  <div>
                    <h2 className="text-2xl font-bold text-slate-900">{selectedPatient.name}</h2>
                    <div className="flex items-center gap-3 text-sm text-slate-500 mt-1">
                      <span>{selectedPatient.age}y, {selectedPatient.gender}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                      <span>Ward: {selectedPatient.ward}</span>
                      <span className="h-1 w-1 rounded-full bg-slate-300"></span>
                      <span>Bed: {selectedPatient.bed}</span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <button 
                    onClick={() => runAssessment(selectedPatient.id)}
                    disabled={loading}
                    className="bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white px-6 py-2.5 rounded-xl font-semibold flex items-center gap-2 shadow-lg shadow-blue-200 transition-all"
                  >
                    {loading ? (
                      <><div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" /> Analyzing...</>
                    ) : (
                      <><BrainCircuit size={18} /> Run AI Assessment</>
                    )}
                  </button>
                </div>
              </div>

              {selectedPatient.currentAssessment ? (
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Risk Overview */}
                  <div className="lg:col-span-2 space-y-6">
                    <div className="grid grid-cols-3 gap-4">
                      {selectedPatient.currentAssessment.predictions.map(pred => (
                        <div key={pred.horizon} className="bg-white p-5 rounded-2xl shadow-sm border border-slate-200 flex flex-col items-center text-center space-y-2">
                          <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{pred.horizon} Outlook</span>
                          <RiskBadge level={pred.level} score={pred.score} size="md" />
                          <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${pred.alert === 'Critical' ? 'bg-red-50 text-red-500' : 'bg-slate-50 text-slate-400'}`}>
                            {pred.alert} Level Alert
                          </span>
                        </div>
                      ))}
                    </div>

                    {/* Vitals Charts */}
                    <div className="space-y-4">
                      <div className="flex items-center justify-between">
                        <h3 className="font-bold text-slate-800 flex items-center gap-2"><Activity size={18} className="text-blue-500"/> Hemodynamic Trends</h3>
                        <span className="text-xs text-slate-400">Last 24 Hours Data</span>
                      </div>
                      <VitalChart 
                        data={selectedPatient.vitals} 
                        vitals={[
                          { key: 'heartRate', name: 'Heart Rate', color: '#3b82f6' },
                          { key: 'sysBP', name: 'Systolic BP', color: '#ef4444' }
                        ]} 
                      />
                      <VitalChart 
                        data={selectedPatient.vitals} 
                        vitals={[
                          { key: 'spO2', name: 'SpO2 (%)', color: '#10b981' },
                          { key: 'respiratoryRate', name: 'RR', color: '#f59e0b' }
                        ]} 
                      />
                    </div>
                  </div>

                  {/* AI Explainability & Actions */}
                  <div className="space-y-6">
                    <div className="bg-slate-900 text-white rounded-2xl p-6 shadow-xl space-y-6">
                      <div className="flex items-center gap-2 text-blue-400">
                        <BrainCircuit size={20} />
                        <h3 className="font-bold text-lg">AI Interpretation</h3>
                      </div>

                      {/* Vitals Insight */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Clinical Markers</h4>
                        {selectedPatient.currentAssessment.explanation.contributingVitals.map((v, i) => (
                          <div key={i} className="bg-white/5 rounded-lg p-3 border border-white/10">
                            <div className="flex justify-between items-center mb-1">
                              <span className="font-semibold text-sm">{v.vital}</span>
                              <span className={`text-xs px-1.5 py-0.5 rounded ${v.impact > 60 ? 'bg-red-500/20 text-red-400' : 'bg-amber-500/20 text-amber-400'}`}>
                                Impact: {v.impact}%
                              </span>
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed">{v.reason}</p>
                          </div>
                        ))}
                      </div>

                      {/* NLP Insight */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Note Phrase Analysis</h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedPatient.currentAssessment.explanation.nlpInsights.map((insight, i) => (
                            <div key={i} className="group relative bg-blue-500/10 hover:bg-blue-500/20 text-blue-300 px-3 py-1.5 rounded-full text-xs border border-blue-500/30 cursor-help transition-all">
                              "{insight.phrase}"
                              <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-slate-800 text-white p-2 rounded shadow-lg w-48 z-10 border border-slate-700">
                                <p className="font-bold mb-1">Sentiment: {insight.sentiment}</p>
                                <p className="opacity-80 leading-tight">{insight.relevance}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Actions */}
                      <div className="space-y-3">
                        <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Recommended Actions</h4>
                        <ul className="space-y-2">
                          {selectedPatient.currentAssessment.explanation.recommendedActions.map((action, i) => (
                            <li key={i} className="flex items-start gap-3 text-xs text-slate-200">
                              <div className="mt-1 bg-blue-500 rounded-full h-1.5 w-1.5 flex-shrink-0" />
                              {action}
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-4 border-t border-white/10 text-[10px] text-slate-500 flex justify-between items-center">
                        <span>Last Assessment: {selectedPatient.currentAssessment.lastUpdated}</span>
                        <div className="flex items-center gap-1">
                          <Stethoscope size={10} /> Powered by Gemini-3
                        </div>
                      </div>
                    </div>

                    {/* Original Data Log */}
                    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm space-y-4">
                      <h3 className="font-bold text-slate-800 flex items-center gap-2"><Clock size={16} /> Recent Notes</h3>
                      <div className="space-y-4 max-h-60 overflow-y-auto pr-2">
                        {selectedPatient.notes.map(note => (
                          <div key={note.id} className="border-l-2 border-slate-200 pl-4 py-1">
                            <div className="flex justify-between items-center mb-1">
                              <span className="text-xs font-bold text-slate-900">{note.author}</span>
                              <span className="text-[10px] text-slate-400">{note.timestamp}</span>
                            </div>
                            <p className="text-xs text-slate-600 line-clamp-3">{note.content}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="bg-white rounded-3xl p-12 text-center border-2 border-dashed border-slate-200">
                  <div className="bg-slate-50 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-slate-400">
                    <Activity size={40} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-2">No active risk assessment</h3>
                  <p className="text-slate-500 max-w-sm mx-auto mb-8">Click "Run AI Assessment" to generate early warning predictions based on current vitals and notes.</p>
                  <button 
                    onClick={() => runAssessment(selectedPatient.id)}
                    className="inline-flex items-center gap-2 text-blue-600 font-bold hover:underline"
                  >
                    Generate Initial Prediction <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Info Modal/Drawer - Architecture Explained */}
      <footer className="bg-white border-t border-slate-100 p-4 text-center">
        <button className="text-xs text-slate-400 flex items-center gap-1 mx-auto hover:text-blue-500 transition-colors">
          <Info size={14} /> CLARiFY-AI ML Architecture Overview
        </button>
        <div className="mt-4 max-w-4xl mx-auto hidden lg:block">
           <div className="grid grid-cols-4 gap-4 text-[10px] uppercase font-bold text-slate-400 tracking-tighter">
              <div className="p-2 border border-slate-100 rounded">1. Time-Series Pre-processing</div>
              <div className="p-2 border border-slate-100 rounded">2. NLP Entity Extraction</div>
              <div className="p-2 border border-slate-100 rounded">3. Multi-modal Fusion</div>
              <div className="p-2 border border-slate-100 rounded">4. Risk Prediction & XAI</div>
           </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
