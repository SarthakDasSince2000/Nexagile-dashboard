export const tabs = [
    { id: 'certifications', label: 'Certifications & Documents' },
    { id: 'ncr-capa', label: 'NCR/CAPA Workflows' },
    { id: 'spc-analytics', label: 'SPC & Quality Analytics' },
    { id: 'audits', label: 'Audit Management' },
];

export const audits = [
    { id: 'QA-992', title: 'ISO 9001 Surveillance', date: '2026-03-15', status: 'Scheduled', priority: 'High', type: 'External' },
    { id: 'QA-993', title: 'Line 4 Yield Containment', date: '2026-02-28', status: 'In Progress', priority: 'Critical', type: 'Internal' },
    { id: 'QA-994', title: 'Supplier Part Verification', date: '2026-02-25', status: 'Findings Open', priority: 'Normal', type: 'Supplier' },
    { id: 'QA-995', title: 'Quarterly Calibration R&R', date: '2026-04-01', status: 'Scheduled', priority: 'Normal', type: 'Compliance' },
];

export const spcData = [
    { time: '08:00', value: 10.2, ucl: 10.5, lcl: 9.5, target: 10.0 },
    { time: '09:00', value: 10.1, ucl: 10.5, lcl: 9.5, target: 10.0 },
    { time: '10:00', value: 9.9, ucl: 10.5, lcl: 9.5, target: 10.0 },
    { time: '11:00', value: 9.8, ucl: 10.5, lcl: 9.5, target: 10.0 },
    { time: '12:00', value: 10.0, ucl: 10.5, lcl: 9.5, target: 10.0 },
    { time: '13:00', value: 10.3, ucl: 10.5, lcl: 9.5, target: 10.0 },
    { time: '14:00', value: 10.4, ucl: 10.5, lcl: 9.5, target: 10.0 },
];
