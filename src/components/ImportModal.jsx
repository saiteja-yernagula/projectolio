import React, { useState } from 'react';
import PropTypes from 'prop-types';
import {
  X,
  Upload,
  FileSpreadsheet,
  PlusCircle,
  Download,
  Check,
  AlertCircle,
  Sparkles,
  Layers,
  ArrowRight,
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { CATEGORIES, parseCSVProjects } from '../data/studentProjects';
import { playClickSound, playSuccessSound } from '../utils/soundEffects';

export default function ImportModal({ isOpen, onClose, onImportProjects, onAddSingleProject }) {
  const [activeTab, setActiveTab] = useState('sheet'); // 'sheet' | 'single'

  // CSV / Sheet state
  const [rawText, setRawText] = useState('');
  const [previewList, setPreviewList] = useState([]);
  const [parseError, setParseError] = useState('');

  // Single Project Form state
  const [singleForm, setSingleForm] = useState({
    studentName: '',
    projectTitle: '',
    liveUrl: '',
    githubUrl: '',
    category: 'Full-Stack Web',
    techStack: 'React, Node.js, Tailwind CSS',
    city: '',
    country: '',
    tagLine: '',
    description: '',
  });

  if (!isOpen) return null;

  // Handle Sheet / CSV Text Parsing
  const handleTextChange = e => {
    const text = e.target.value;
    setRawText(text);
    setParseError('');

    if (text.trim()) {
      try {
        const parsed = parseCSVProjects(text);
        if (parsed.length > 0) {
          setPreviewList(parsed);
        } else {
          setPreviewList([]);
          setParseError(
            'No valid project rows detected. Check that your text has headers like Name, Title, URL.'
          );
        }
      } catch (err) {
        setParseError('Could not parse text: ' + err.message);
      }
    } else {
      setPreviewList([]);
    }
  };

  const handleExecuteImport = () => {
    if (previewList.length === 0) return;
    playSuccessSound();
    onImportProjects(previewList);

    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch (e) {}

    onClose();
  };

  // Handle Single Project Submit
  const handleSingleSubmit = e => {
    e.preventDefault();
    if (!singleForm.projectTitle.trim() || !singleForm.studentName.trim()) {
      return;
    }

    playSuccessSound();
    const newProj = {
      id: `proj-${Date.now()}`,
      studentName: singleForm.studentName.trim(),
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(singleForm.studentName)}`,
      college: 'Student Showcase Academy',
      city: singleForm.city.trim() || 'Global Hub',
      country: singleForm.country.trim() || '',
      projectTitle: singleForm.projectTitle.trim(),
      tagLine: singleForm.tagLine.trim() || singleForm.description.slice(0, 60) + '...',
      category: singleForm.category,
      description:
        singleForm.description.trim() ||
        `Innovative student project created by ${singleForm.studentName}.`,
      keyFeatures: [
        'Interactive UI layout',
        'Real-time features',
        'Responsive design',
        'Modern web architecture',
      ],
      techStack: singleForm.techStack
        .split(',')
        .map(t => t.trim())
        .filter(Boolean),
      liveUrl: singleForm.liveUrl.startsWith('http')
        ? singleForm.liveUrl
        : singleForm.liveUrl
          ? `https://${singleForm.liveUrl}`
          : 'https://github.com',
      githubUrl: singleForm.githubUrl.startsWith('http')
        ? singleForm.githubUrl
        : singleForm.githubUrl
          ? `https://${singleForm.githubUrl}`
          : '',
      likesCount: 1,
      lat: Math.random() * 120 - 60,
      lng: Math.random() * 360 - 180,
    };

    onAddSingleProject(newProj);

    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
      });
    } catch (e) {}

    onClose();
  };

  // Download Sample CSV template
  const handleDownloadSampleCSV = () => {
    playClickSound();
    const sampleCsv = `Student Name,Project Title,Live URL,Category,Tech Stack,City,Description
Sarah Jenkins,MediPulse AI,https://github.com,AI & Machine Learning,"Python, PyTorch, React",Boston,Real-time ECG arrhythmia detection with deep convolutional neural networks
David Kim,OmniCommerce 3D,https://github.com,Full-Stack Web,"Next.js, Three.js, Stripe",Seoul,Interactive 3D product visualizer with AR try-on and instant crypto checkout
Lucas Silva,AeroDrone Sim,https://github.com,3D & Game Dev,"Three.js, WebAssembly, GLSL",Rio de Janeiro,Physics-accurate browser flight simulator for autonomous drone delivery
Maya Lin,SolVault DAO,https://github.com,Blockchain & Web3,"Solidity, Rust, Ethers.js",Toronto,Zero-knowledge multi-signature treasury management on Ethereum and Solana`;

    const blob = new Blob([sampleCsv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', 'student_projects_sample_template.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  // Paste Sample Data directly into textarea
  const handleLoadDemoData = () => {
    playClickSound();
    const sampleData = `Student Name\tProject Title\tLive URL\tCategory\tTech Stack\tCity\tDescription
Ananya Verma\tQuantumCloud Lab\thttps://github.com\tData Science & Analytics\tReact, WebAssembly, Python\tBengaluru\tVisual cloud simulator for distributed quantum gate algorithms
Carlos Ruiz\tSolarTrack IoT\thttps://github.com\tIoT & Smart Systems\tESP32, MQTT, Node.js\tMadrid\tAutonomous smart solar tracking panel with cloud telemetry
Emily Watson\tBioShield X\thttps://github.com\tCybersecurity & Cloud\tGo, eBPF, Kubernetes\tLondon\tZero-day container vulnerability scanner and firewall
Kenji Sato\tSoundMatrix 3D\thttps://github.com\t3D & Game Dev\tThree.js, WebGPU, Tone.js\tTokyo\tInteractive spatial 3D synthesizer with geometric waveforms`;

    setRawText(sampleData);
    const parsed = parseCSVProjects(sampleData);
    setPreviewList(parsed);
    setParseError('');
  };

  return (
    <div className="spg-modal-backdrop" onClick={onClose}>
      <div className="spg-modal-container" onClick={e => e.stopPropagation()}>
        {/* Modal Header */}
        <div className="spg-modal-header">
          <div className="spg-modal-title-group">
            <div className="spg-modal-icon-badge">
              <FileSpreadsheet size={20} />
            </div>
            <div>
              <h2 className="spg-modal-title">Add & Import Student Projects</h2>
              <p className="spg-modal-subtitle">
                Paste Google Sheets data, upload CSV files, or add individual projects
              </p>
            </div>
          </div>
          <button className="spg-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        {/* Modal Tabs */}
        <div className="spg-modal-tabs">
          <button
            className={`spg-modal-tab ${activeTab === 'sheet' ? 'active' : ''}`}
            onClick={() => {
              playClickSound();
              setActiveTab('sheet');
            }}
          >
            <Upload size={16} />
            <span>Import Google Sheets / CSV</span>
          </button>
          <button
            className={`spg-modal-tab ${activeTab === 'single' ? 'active' : ''}`}
            onClick={() => {
              playClickSound();
              setActiveTab('single');
            }}
          >
            <PlusCircle size={16} />
            <span>Add Single Project</span>
          </button>
        </div>

        {/* Tab 1: Sheet / CSV Import */}
        {activeTab === 'sheet' && (
          <div className="spg-modal-body">
            <div className="spg-import-instructions">
              <div className="spg-instruction-step">
                <span className="spg-step-num">1</span>
                <span>Open your Google Sheet or Excel spreadsheet.</span>
              </div>
              <div className="spg-instruction-step">
                <span className="spg-step-num">2</span>
                <span>
                  Select all project rows (including headers) and copy them (`Ctrl+C` / `Cmd+C`).
                </span>
              </div>
              <div className="spg-instruction-step">
                <span className="spg-step-num">3</span>
                <span>
                  Paste below — all columns will be auto-mapped and placed onto the 3D globe!
                </span>
              </div>
            </div>

            <div className="spg-sample-bar">
              <button
                type="button"
                className="spg-secondary-btn spg-btn-sm"
                onClick={handleDownloadSampleCSV}
              >
                <Download size={14} />
                <span>Download Sample CSV Template</span>
              </button>
              <button
                type="button"
                className="spg-secondary-btn spg-btn-sm"
                onClick={handleLoadDemoData}
              >
                <Sparkles size={14} />
                <span>Paste Sample 4 Projects</span>
              </button>
            </div>

            <div className="spg-textarea-group">
              <textarea
                rows={6}
                value={rawText}
                onChange={handleTextChange}
                placeholder="Paste copied Google Sheet rows or CSV data here...&#10;Example:&#10;Student Name	Project Title	Live URL	Category	Tech Stack	City&#10;Alex Morgan	HyperTrack 3D	https://myapp.com	3D & Game Dev	Three.js, React	San Francisco"
                className="spg-import-textarea"
              />
            </div>

            {parseError && (
              <div className="spg-alert-error">
                <AlertCircle size={16} />
                <span>{parseError}</span>
              </div>
            )}

            {/* Parsed Live Preview Table */}
            {previewList.length > 0 && (
              <div className="spg-preview-section">
                <div className="spg-preview-header">
                  <div className="spg-preview-count">
                    <Check size={16} color="#10b981" />
                    <span>
                      <strong>{previewList.length}</strong> projects ready to import
                    </span>
                  </div>
                </div>

                <div className="spg-preview-table-wrapper">
                  <table className="spg-preview-table">
                    <thead>
                      <tr>
                        <th>#</th>
                        <th>Student</th>
                        <th>Project</th>
                        <th>Category</th>
                        <th>Live Link</th>
                        <th>City</th>
                      </tr>
                    </thead>
                    <tbody>
                      {previewList.slice(0, 5).map((p, idx) => (
                        <tr key={idx}>
                          <td>{idx + 1}</td>
                          <td>
                            <strong>{p.studentName}</strong>
                          </td>
                          <td>{p.projectTitle}</td>
                          <td>
                            <span
                              className="spg-mini-badge"
                              style={{ color: CATEGORIES[p.category]?.color || '#38bdf8' }}
                            >
                              {p.category}
                            </span>
                          </td>
                          <td className="spg-table-link">{p.liveUrl}</td>
                          <td>{p.city}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                  {previewList.length > 5 && (
                    <div className="spg-table-footer">
                      ...and {previewList.length - 5} more projects
                    </div>
                  )}
                </div>
              </div>
            )}

            {/* Actions */}
            <div className="spg-modal-footer">
              <button className="spg-secondary-btn" onClick={onClose}>
                Cancel
              </button>
              <button
                className="spg-primary-cta"
                disabled={previewList.length === 0}
                onClick={handleExecuteImport}
                style={{
                  opacity: previewList.length === 0 ? 0.5 : 1,
                  cursor: previewList.length === 0 ? 'not-allowed' : 'pointer',
                }}
              >
                <span>Import {previewList.length} Projects to 3D Globe</span>
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        )}

        {/* Tab 2: Single Project Add Form */}
        {activeTab === 'single' && (
          <form onSubmit={handleSingleSubmit} className="spg-modal-body">
            <div className="spg-form-grid">
              <div className="spg-form-field">
                <label className="spg-form-label">Student / Creator Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Maya Chen"
                  value={singleForm.studentName}
                  onChange={e => setSingleForm({ ...singleForm, studentName: e.target.value })}
                  className="spg-form-input"
                />
              </div>

              <div className="spg-form-field">
                <label className="spg-form-label">Project Title *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. CyberVision AI"
                  value={singleForm.projectTitle}
                  onChange={e => setSingleForm({ ...singleForm, projectTitle: e.target.value })}
                  className="spg-form-input"
                />
              </div>

              <div className="spg-form-field">
                <label className="spg-form-label">Category / Domain *</label>
                <select
                  value={singleForm.category}
                  onChange={e => setSingleForm({ ...singleForm, category: e.target.value })}
                  className="spg-form-input"
                >
                  {Object.keys(CATEGORIES).map(cat => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
              </div>

              <div className="spg-form-field">
                <label className="spg-form-label">Live Deployment URL *</label>
                <input
                  type="text"
                  required
                  placeholder="https://myproject.vercel.app"
                  value={singleForm.liveUrl}
                  onChange={e => setSingleForm({ ...singleForm, liveUrl: e.target.value })}
                  className="spg-form-input"
                />
              </div>

              <div className="spg-form-field">
                <label className="spg-form-label">Tech Stack (comma separated)</label>
                <input
                  type="text"
                  placeholder="e.g. React, Three.js, Tailwind, FastAPI"
                  value={singleForm.techStack}
                  onChange={e => setSingleForm({ ...singleForm, techStack: e.target.value })}
                  className="spg-form-input"
                />
              </div>

              <div className="spg-form-field">
                <label className="spg-form-label">City / Location</label>
                <input
                  type="text"
                  placeholder="e.g. Tokyo, Japan"
                  value={singleForm.city}
                  onChange={e => setSingleForm({ ...singleForm, city: e.target.value })}
                  className="spg-form-input"
                />
              </div>

              <div className="spg-form-field spg-col-span-2">
                <label className="spg-form-label">Short Tagline</label>
                <input
                  type="text"
                  placeholder="A one-sentence punchy description of the project"
                  value={singleForm.tagLine}
                  onChange={e => setSingleForm({ ...singleForm, tagLine: e.target.value })}
                  className="spg-form-input"
                />
              </div>

              <div className="spg-form-field spg-col-span-2">
                <label className="spg-form-label">Full Project Overview</label>
                <textarea
                  rows={3}
                  placeholder="Detailed description of what the student created, key problems solved, and architecture..."
                  value={singleForm.description}
                  onChange={e => setSingleForm({ ...singleForm, description: e.target.value })}
                  className="spg-form-input"
                />
              </div>
            </div>

            <div className="spg-modal-footer">
              <button type="button" className="spg-secondary-btn" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="spg-primary-cta">
                <Sparkles size={16} />
                <span>Deploy Project to 3D Globe</span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

ImportModal.propTypes = {
  isOpen: PropTypes.bool,
  onClose: PropTypes.func,
  onImportProjects: PropTypes.func,
  onAddSingleProject: PropTypes.func,
};

ImportModal.defaultProps = {
  isOpen: false,
  onClose: () => {},
  onImportProjects: () => {},
  onAddSingleProject: () => {},
};
