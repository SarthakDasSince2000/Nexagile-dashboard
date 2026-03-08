export const fpyData = [
    { day: 'Day 1', fpy: 94.2 }, { day: 'Day 5', fpy: 95.1 }, { day: 'Day 10', fpy: 94.8 },
    { day: 'Day 15', fpy: 96.0 }, { day: 'Day 20', fpy: 96.4 }, { day: 'Day 25', fpy: 96.2 }, { day: 'Day 30', fpy: 96.8 }
];

export const rcaInitialData = [
    { id: '8D-2026-042', desc: 'High torque failures on Line 2 Assembly', stage: 'D5: Develop PCA', cause: 'Calibration drift on driver tool', owner: 'M. Torres (Mfg Eng)', statusClass: 'warning', isOpen: true },
    { id: '8D-2026-041', desc: 'Customer RMA spike: Display flicker', stage: 'D3: Interim Containment', cause: 'Pending (Suspect PCB batch)', owner: 'S. Chen (Quality)', statusClass: 'info', isOpen: true },
    { id: '8D-2026-039', desc: 'Adhesive curing failures', stage: 'D8: Recognize Team', cause: 'Oven profile out of spec. Verified.', owner: 'J. Smith (Process)', statusClass: 'success', isOpen: false },
];

export const tabs = [
    { id: 'executive', label: 'Executive Roll-up' },
    { id: 'oee', label: 'OEE Dashboards' },
    { id: 'yield', label: 'First Pass Yield & Scrap' },
    { id: 'rca', label: 'Root Cause (8D) Analytics' },
    { id: 'vsm', label: 'Value Stream Mapping' },
];
