import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'
import App from './App.jsx'

window.handleAction = (actionName) => {
  const lowerAction = actionName.toLowerCase();

  if (lowerAction.includes('upload') || lowerAction.includes('browse')) {
    const input = document.createElement('input');
    input.type = 'file';
    input.onchange = (e) => {
      if (e.target.files.length > 0) {
        alert(`Successfully uploaded "${e.target.files[0].name}"!`);
      }
    };
    input.click();
    return;
  }

  if (lowerAction.includes('filter') || lowerAction.includes('view') || lowerAction.includes('expand') || lowerAction.includes('compare')) {
    alert(`Opening detailed view for: ${actionName}`);
    return;
  }

  // Fallback to downloading a mock document
  let ext = 'csv';
  let content = 'Mock Data Export\nID;Value;Status\n1;Demo Data;Success\n2;Test Item;In Progress';

  if (lowerAction.includes('pdf') || lowerAction.includes('report') || lowerAction.includes('bundle')) {
    ext = 'pdf';
    content = '%PDF-1.4\n% Mock PDF for ' + actionName + '\n% (This is a dummy file)';
  }

  const blob = new Blob([content], { type: ext === 'pdf' ? 'application/pdf' : 'text/csv' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = `${actionName.replace(/[^a-z0-9]/gi, '_').toLowerCase()}_export.${ext}`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
