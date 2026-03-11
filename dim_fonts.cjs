const fs = require('fs');
const path = require('path');

const walkSync = function (dir, filelist) {
    const files = fs.readdirSync(dir);
    filelist = filelist || [];
    files.forEach(function (file) {
        if (fs.statSync(path.join(dir, file)).isDirectory()) {
            filelist = walkSync(path.join(dir, file), filelist);
        }
        else {
            if (file.endsWith('.js') || file.endsWith('.jsx') || file.endsWith('.css')) {
                filelist.push(path.join(dir, file));
            }
        }
    });
    return filelist;
};

const srcDir = path.join(__dirname, 'src');
const filesToProcess = walkSync(srcDir);

filesToProcess.forEach(file => {
    let content = fs.readFileSync(file, 'utf8');
    let originalContent = content;

    // Change CSS font-weights
    content = content.replace(/font-weight:\s*800/gi, 'font-weight: 600');
    content = content.replace(/font-weight:\s*700/gi, 'font-weight: 500');
    content = content.replace(/font-weight:\s*600/gi, 'font-weight: 400'); // the kpi was 600 originally, we moved to 500, user wanted less, 400 is good.
    content = content.replace(/font-weight:\s*bold/gi, 'font-weight: 500');

    // Change JSX fontWeights
    content = content.replace(/fontWeight:\s*'800'/g, "fontWeight: '600'");
    content = content.replace(/fontWeight:\s*800/g, "fontWeight: 600");
    content = content.replace(/fontWeight:\s*'700'/g, "fontWeight: '500'");
    content = content.replace(/fontWeight:\s*700/g, "fontWeight: 500");
    content = content.replace(/fontWeight:\s*'600'/g, "fontWeight: '400'");
    content = content.replace(/fontWeight:\s*600/g, "fontWeight: 400");
    content = content.replace(/fontWeight:\s*'bold'/gi, "fontWeight: '500'");

    // Specific fix for Dashboard.css opacity 0.9 -> 0.8 on kpi-value
    if (file.endsWith('Dashboard.css') || file.endsWith('index.css') || file.endsWith('Layout.css')) {
        content = content.replace(/opacity:\s*0\.9;/g, 'opacity: 0.8;');
    }

    // Brightness fixes on index.css
    if (file.endsWith('index.css')) {
        content = content.replace(/--text-primary:\s*#f8fafc;/g, '--text-primary: #cbd5e1;');
    }

    // Also dim any hardcoded absolute whites
    content = content.replace(/color:\s*'#fff'/gi, "color: 'rgba(255, 255, 255, 0.85)'");
    content = content.replace(/color:\s*'#ffffff'/gi, "color: 'rgba(255, 255, 255, 0.85)'");
    content = content.replace(/color:\s*'white'/gi, "color: 'rgba(255, 255, 255, 0.85)'");


    if (content !== originalContent) {
        fs.writeFileSync(file, content, 'utf8');
        console.log('Modified:', file);
    }
});

console.log('Done.');
