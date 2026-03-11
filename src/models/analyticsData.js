export const fpyData = [
    { day: 'Day 1', fpy: 94.2 }, { day: 'Day 5', fpy: 95.1 }, { day: 'Day 10', fpy: 94.8 },
    { day: 'Day 15', fpy: 96.0 }, { day: 'Day 20', fpy: 96.4 }, { day: 'Day 25', fpy: 96.2 }, { day: 'Day 30', fpy: 96.8 }
];

export const fpyDataQuarter = [
    { day: 'Week 1', fpy: 93.0 }, { day: 'Week 3', fpy: 94.5 }, { day: 'Week 5', fpy: 95.2 },
    { day: 'Week 7', fpy: 94.8 }, { day: 'Week 9', fpy: 96.1 }, { day: 'Week 11', fpy: 96.5 }, { day: 'Week 13', fpy: 97.2 }
];

export const fpyDataYear = [
    { day: 'Jan', fpy: 91.5 }, { day: 'Mar', fpy: 93.2 }, { day: 'May', fpy: 94.8 },
    { day: 'Jul', fpy: 95.5 }, { day: 'Sep', fpy: 96.0 }, { day: 'Nov', fpy: 96.8 }, { day: 'Dec', fpy: 97.5 }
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
