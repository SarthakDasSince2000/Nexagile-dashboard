const fs = require('fs');
const path = require('path');

const srcDir = path.join(__dirname, '..');

// Helper to ensure directories exist
const ensureDir = (dir) => {
    if (!fs.existsSync(dir)) {
        fs.mkdirSync(dir, { recursive: true });
    }
};

// Create new folders
const newFolders = ['layouts', 'models', 'services', 'hooks', 'utils', 'constants', 'styles', 'api', 'config'];
newFolders.forEach(f => ensureDir(path.join(srcDir, f)));

// Define moves: { oldPath: '...', newPath: '...' }
const moves = [
    { from: 'components/layout/Layout.jsx', to: 'layouts/Layout.jsx' },
    { from: 'components/layout/Header.jsx', to: 'layouts/Header.jsx' },
    { from: 'components/layout/Sidebar.jsx', to: 'layouts/Sidebar.jsx' },
    { from: 'components/layout/Layout.css', to: 'styles/Layout.css' },
    { from: 'pages/Auth/Auth.css', to: 'styles/Auth.css' },
    { from: 'pages/Dashboard/Dashboard.css', to: 'styles/Dashboard.css' },
    { from: 'index.css', to: 'styles/index.css' },
    { from: 'pages/Analytics/data.js', to: 'models/analyticsData.js' },
    { from: 'pages/SupplyChain/data.js', to: 'models/supplyChainData.js' },
    { from: 'pages/AfterSales/data.js', to: 'models/afterSalesData.js' },
    { from: 'pages/Quality/data.js', to: 'models/qualityData.js' },
    { from: 'components/ProtectedRoute.jsx', to: 'context/ProtectedRoute.jsx' }
];

// Perform moves
moves.forEach(move => {
    const fromPath = path.join(srcDir, move.from);
    const toPath = path.join(srcDir, move.to);
    if (fs.existsSync(fromPath)) {
        fs.renameSync(fromPath, toPath);
        console.log(`Moved ${move.from} to ${move.to}`);
    }
});

// Update imports recursively
const updateImports = (dir) => {
    const files = fs.readdirSync(dir);
    files.forEach(file => {
        const fullPath = path.join(dir, file);
        if (fs.statSync(fullPath).isDirectory()) {
            updateImports(fullPath);
        } else if (fullPath.endsWith('.jsx') || fullPath.endsWith('.js')) {
            let content = fs.readFileSync(fullPath, 'utf8');
            let originalContent = content;

            // Layout updates
            content = content.replace(/import \{ Layout \} from '.*?components\/layout\/Layout';/g, "import { Layout } from '../../layouts/Layout';");
            content = content.replace(/import \{ Header \} from '.*?Header';/g, "import { Header } from './Header';"); // In Layout.jsx
            content = content.replace(/import \{ Sidebar \} from '.*?Sidebar';/g, "import { Sidebar } from './Sidebar';"); // In Layout.jsx

            // For relative imports inside the new layouts folder
            if (fullPath.includes('layouts\\Layout.jsx') || fullPath.includes('layouts/Layout.jsx')) {
                content = content.replace(/import '\.\/Layout\.css';/g, "import '../styles/Layout.css';");
                content = content.replace(/import \{ CrudModals \} from '\.\.\/\.\.\/components\/CrudModals';/g, "import { CrudModals } from '../components/CrudModals';");
            }
            if (fullPath.includes('layouts\\Header.jsx') || fullPath.includes('layouts/Header.jsx')) {
                content = content.replace(/import '\.\/Layout\.css';/g, "import '../styles/Layout.css';");
            }
            if (fullPath.includes('layouts\\Sidebar.jsx') || fullPath.includes('layouts/Sidebar.jsx')) {
                content = content.replace(/import '\.\/Layout\.css';/g, "import '../styles/Layout.css';");
            }

            // CSS updates
            content = content.replace(/import '\.\/Auth\.css';/g, "import '../../styles/Auth.css';");
            content = content.replace(/import '\.\/Dashboard\.css';/g, "import '../../styles/Dashboard.css';");
            content = content.replace(/import '\.\/index\.css';/g, "import './styles/index.css';"); // App.jsx
            content = content.replace(/import '\.\/styles\/index\.css';/g, "import './styles/index.css';"); // Prevent duplicate replacement

            // Model updates
            if (fullPath.includes('Analytics.jsx')) {
                content = content.replace(/from '\.\/data';/g, "from '../../models/analyticsData';");
            }
            if (fullPath.includes('SupplyChain.jsx')) {
                content = content.replace(/from '\.\/data';/g, "from '../../models/supplyChainData';");
            }
            if (fullPath.includes('AfterSales.jsx')) {
                content = content.replace(/from '\.\/data';/g, "from '../../models/afterSalesData';");
            }
            if (fullPath.includes('Quality.jsx')) {
                content = content.replace(/from '\.\/data';/g, "from '../../models/qualityData';");
            }

            // ProtectedRoute
            content = content.replace(/from '\.\/components\/ProtectedRoute';/g, "from './context/ProtectedRoute';");
            content = content.replace(/from '\.\.\/\.\.\/components\/ProtectedRoute';/g, "from '../../context/ProtectedRoute';");

            // App.jsx layout import
            if (fullPath.endsWith('App.jsx')) {
                content = content.replace(/from '\.\/components\/layout\/Layout'/g, "from './layouts/Layout'");
                content = content.replace(/import \{ useAuth \} from '\.\/context\/AuthContext';/g, "import { AuthProvider, useAuth } from './hooks/useAuth';");
            }

            if (content !== originalContent) {
                fs.writeFileSync(fullPath, content, 'utf8');
                console.log(`Updated imports in ${file}`);
            }
        }
    });
};

updateImports(srcDir);

// Generate boilerplate files for architecture demonstration
fs.writeFileSync(path.join(srcDir, 'hooks/useAuth.js'), `export { AuthProvider, useAuth } from '../context/AuthContext';\n`);
fs.writeFileSync(path.join(srcDir, 'hooks/useCrud.js'), `export { CrudProvider, useCrud } from '../context/CrudContext';\n`);
fs.writeFileSync(path.join(srcDir, 'api/apiClient.js'), `// Centralized Axios/Fetch API client configuration\nexport const apiClient = {};\n`);
fs.writeFileSync(path.join(srcDir, 'services/auth.service.js'), `// Business logic for authentication (login, logout, token refresh)\nimport { apiClient } from '../api/apiClient';\nexport const authService = {};\n`);
fs.writeFileSync(path.join(srcDir, 'services/crud.service.js'), `// Business logic for generalized CRUD operations with the backend\nimport { apiClient } from '../api/apiClient';\nexport const crudService = {};\n`);
fs.writeFileSync(path.join(srcDir, 'utils/formatters.js'), `// Utility functions for string, date, and currency formatting\nexport const formatCurrency = (val) => \`\$\${val.toFixed(2)}\`;\n`);
fs.writeFileSync(path.join(srcDir, 'constants/index.js'), `// Global application constants\nexport const APP_VERSION = '1.0.0';\nexport const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';\n`);
fs.writeFileSync(path.join(srcDir, 'config/env.js'), `// Environment configurations and feature flags\nexport const env = { isProd: false };\n`);

// Clean up empty layout folder
if (fs.existsSync(path.join(srcDir, 'components/layout'))) {
    fs.rmdirSync(path.join(srcDir, 'components/layout'));
}

console.log('Successfully refactored folder structure.');
