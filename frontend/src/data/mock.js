export const PROJECTS = [
  { id: 'PRJ-101', name: 'Core Banking Portal', code: 'CBP', members: 8, status: 'Active', lead: 'Ananya Rao', color: 'bg-indigo-500' },
  { id: 'PRJ-102', name: 'Mobile Banking App', code: 'MBA', members: 6, status: 'Active', lead: 'Vikram Singh', color: 'bg-emerald-500' },
  { id: 'PRJ-103', name: 'Claims Processing Engine', code: 'CPE', members: 5, status: 'On Hold', lead: 'Meera Iyer', color: 'bg-amber-500' },
  { id: 'PRJ-104', name: 'Customer Portal Redesign', code: 'CPR', members: 4, status: 'Active', lead: 'Arjun Nair', color: 'bg-rose-500' },
]

export const TICKET_STATUSES = ['Open', 'Picked', 'In Progress', 'Resolved', 'Reverification', 'Closed']
export const SEVERITIES = ['Critical', 'High', 'Medium', 'Low']

export const TICKETS = [
  { id: 'TCK-2041', title: 'Login fails with SSO when session cookie expires', project: 'PRJ-101', severity: 'Critical', status: 'In Progress', assignee: 'Rahul Verma', reporter: 'Priya Sharma', created: '2025-12-18', updated: '2025-12-24', labels: ['auth', 'sso'], desc: 'Users on SSO get a 500 error instead of being redirected to login after cookie expiry.' },
  { id: 'TCK-2042', title: 'Balance inquiry shows stale data after fund transfer', project: 'PRJ-101', severity: 'High', status: 'Reverification', assignee: 'Rahul Verma', reporter: 'Ananya Rao', created: '2025-12-17', updated: '2025-12-23', labels: ['balance', 'cache'], desc: 'Balance API returns cached value for ~60s after a successful transfer.' },
  { id: 'TCK-2043', title: 'Push notification not received on Android 14', project: 'PRJ-102', severity: 'High', status: 'Picked', assignee: 'Sneha Kulkarni', reporter: 'Vikram Singh', created: '2025-12-20', updated: '2025-12-21', labels: ['mobile', 'notifications'], desc: 'FCM token registration succeeds but notifications never arrive on Android 14 devices.' },
  { id: 'TCK-2044', title: 'App crashes on biometric unlock after app update', project: 'PRJ-102', severity: 'Critical', status: 'Open', assignee: null, reporter: 'Priya Sharma', created: '2025-12-24', updated: '2025-12-24', labels: ['mobile', 'crash'], desc: 'Crash in BiometricPrompt callback after updating to v3.8.1.' },
  { id: 'TCK-2045', title: 'Claim status webhook retries indefinitely on 4xx', project: 'PRJ-103', severity: 'Medium', status: 'Resolved', assignee: 'Karan Mehta', reporter: 'Meera Iyer', created: '2025-12-15', updated: '2025-12-22', labels: ['webhook', 'retry'], desc: 'Retry queue does not honour max-attempts for client errors.' },
  { id: 'TCK-2046', title: 'PDF export of claim report truncates tables', project: 'PRJ-103', severity: 'Low', status: 'Closed', assignee: 'Karan Mehta', reporter: 'Meera Iyer', created: '2025-12-10', updated: '2025-12-19', labels: ['reporting'], desc: 'Wide tables overflow page width in generated PDF.' },
  { id: 'TCK-2047', title: 'Address form validation rejects valid pincode', project: 'PRJ-104', severity: 'Medium', status: 'Open', assignee: null, reporter: 'Arjun Nair', created: '2025-12-22', updated: '2025-12-22', labels: ['forms', 'validation'], desc: 'Regex rejects 6-digit pincodes starting with 0.' },
  { id: 'TCK-2048', title: 'Dashboard charts render blank on Safari 17', project: 'PRJ-104', severity: 'High', status: 'In Progress', assignee: 'Sneha Kulkarni', reporter: 'Ananya Rao', created: '2025-12-19', updated: '2025-12-23', labels: ['ui', 'charts'], desc: 'Recharts canvas fails to paint under Safari 17 private mode.' },
  { id: 'TCK-2049', title: 'Duplicate debit entry on double-click of Pay button', project: 'PRJ-101', severity: 'Critical', status: 'Picked', assignee: 'Rahul Verma', reporter: 'Vikram Singh', created: '2025-12-23', updated: '2025-12-23', labels: ['payments', 'race-condition'], desc: 'Double submission creates two debit transactions.' },
  { id: 'TCK-2050', title: 'Session timeout warning appears too early', project: 'PRJ-101', severity: 'Low', status: 'Resolved', assignee: 'Rahul Verma', reporter: 'Priya Sharma', created: '2025-12-12', updated: '2025-12-20', labels: ['auth', 'ux'], desc: 'Warning modal fires at 50% of idle time instead of 80%.' },
]

export const DEVELOPERS = [
  { name: 'Rahul Verma', tickets: 14, resolved: 11, avgPickHrs: 3.2, avgResolveHrs: 26.5, reopenRate: '4%' },
  { name: 'Sneha Kulkarni', tickets: 11, resolved: 9, avgPickHrs: 5.1, avgResolveHrs: 31.0, reopenRate: '9%' },
  { name: 'Karan Mehta', tickets: 9, resolved: 8, avgPickHrs: 8.4, avgResolveHrs: 42.3, reopenRate: '0%' },
  { name: 'Dev Patel', tickets: 7, resolved: 5, avgPickHrs: 12.6, avgResolveHrs: 55.8, reopenRate: '14%' },
]

export const RELEASES = [
  { id: 'REL-2.4.0', version: 'v2.4.0', project: 'PRJ-101', date: '2025-12-20', status: 'Published', notes: ['SSO login stability fixes', 'Balance cache invalidation on transfers', 'Payment double-submit guard'] },
  { id: 'REL-1.9.3', version: 'v1.9.3', project: 'PRJ-102', date: '2025-12-15', status: 'Published', notes: ['Biometric unlock crash fix', 'FCM token refresh on login', 'Dark mode contrast fixes'] },
  { id: 'REL-3.1.0', version: 'v3.1.0', project: 'PRJ-104', date: '2025-12-28', status: 'Draft', notes: ['New claims dashboard widgets', 'Bulk approve workflow', 'Export to CSV/PDF'] },
]

export const APPROVALS = [
  { id: 'APR-118', type: 'Bug Closure', ticket: 'TCK-2046', project: 'PRJ-103', requester: 'Karan Mehta', step: 'QA Head sign-off', date: '2025-12-24', status: 'Pending' },
  { id: 'APR-117', type: 'Release Go-Live', ticket: null, project: 'PRJ-104', requester: 'Arjun Nair', step: 'Release Manager approval', date: '2025-12-23', status: 'Pending' },
  { id: 'APR-116', type: 'Severity Escalation', ticket: 'TCK-2044', project: 'PRJ-102', requester: 'Priya Sharma', step: 'QA Head escalation review', date: '2025-12-22', status: 'Pending' },
  { id: 'APR-115', type: 'Workflow Change', ticket: null, project: 'PRJ-101', requester: 'Ananya Rao', step: 'Super Admin approval', date: '2025-12-21', status: 'Pending' },
]

export const USERS = [
  { id: 1, name: 'Aditi Malhotra', email: 'aditi@qa.dev', role: 'Super Admin', status: 'Active', lastLogin: '2025-12-24 09:12' },
  { id: 2, name: 'Rahul Verma', email: 'rahul@dev.dev', role: 'Developer', status: 'Active', lastLogin: '2025-12-24 08:45' },
  { id: 3, name: 'Priya Sharma', email: 'priya@qa.dev', role: 'QA Tester', status: 'Active', lastLogin: '2025-12-23 17:30' },
  { id: 4, name: 'Ananya Rao', email: 'ananya@qa.dev', role: 'QA Head', status: 'Active', lastLogin: '2025-12-24 10:02' },
  { id: 5, name: 'Vikram Singh', email: 'vikram@pm.dev', role: 'Project Manager', status: 'Active', lastLogin: '2025-12-22 14:11' },
  { id: 6, name: 'Sneha Kulkarni', email: 'sneha@dev.dev', role: 'Developer', status: 'Active', lastLogin: '2025-12-24 09:58' },
  { id: 7, name: 'Karan Mehta', email: 'karan@dev.dev', role: 'Developer', status: 'Inactive', lastLogin: '2025-12-10 11:20' },
]

export const PERMISSIONS = [
  'Create Tickets', 'Edit Tickets', 'Delete Tickets', 'Change Status',
  'Approve Closures', 'Manage Releases', 'Manage Users', 'Manage Roles',
  'View Audit Logs', 'Configure Workflow', 'Raise Approvals', 'View Reports',
]

export const ROLE_MATRIX = {
  'Super Admin':   { 'Create Tickets': 1, 'Edit Tickets': 1, 'Delete Tickets': 1, 'Change Status': 1, 'Approve Closures': 1, 'Manage Releases': 1, 'Manage Users': 1, 'Manage Roles': 1, 'View Audit Logs': 1, 'Configure Workflow': 1, 'Raise Approvals': 1, 'View Reports': 1 },
  'QA Head':       { 'Create Tickets': 1, 'Edit Tickets': 1, 'Delete Tickets': 1, 'Change Status': 1, 'Approve Closures': 1, 'Manage Releases': 0, 'Manage Users': 0, 'Manage Roles': 0, 'View Audit Logs': 1, 'Configure Workflow': 0, 'Raise Approvals': 1, 'View Reports': 1 },
  'QA Tester':     { 'Create Tickets': 1, 'Edit Tickets': 1, 'Delete Tickets': 0, 'Change Status': 1, 'Approve Closures': 0, 'Manage Releases': 0, 'Manage Users': 0, 'Manage Roles': 0, 'View Audit Logs': 0, 'Configure Workflow': 0, 'Raise Approvals': 1, 'View Reports': 1 },
  'Developer':     { 'Create Tickets': 0, 'Edit Tickets': 1, 'Delete Tickets': 0, 'Change Status': 1, 'Approve Closures': 0, 'Manage Releases': 0, 'Manage Users': 0, 'Manage Roles': 0, 'View Audit Logs': 0, 'Configure Workflow': 0, 'Raise Approvals': 0, 'View Reports': 0 },
  'Project Manager':{ 'Create Tickets': 1, 'Edit Tickets': 1, 'Delete Tickets': 0, 'Change Status': 1, 'Approve Closures': 1, 'Manage Releases': 1, 'Manage Users': 0, 'Manage Roles': 0, 'View Audit Logs': 0, 'Configure Workflow': 0, 'Raise Approvals': 1, 'View Reports': 1 },
}

export const AUDIT_LOGS = [
  { id: 1, user: 'Aditi Malhotra', action: 'LOGIN_SUCCESS', detail: 'Login from 192.168.1.42', time: '2025-12-24 10:02:11' },
  { id: 2, user: 'Priya Sharma', action: 'TICKET_STATUS_CHANGE', detail: 'TCK-2044 Open → Picked', time: '2025-12-24 09:47:03' },
  { id: 3, user: 'rahul@dev.dev', action: 'LOGIN_FAILED', detail: 'Invalid password attempt', time: '2025-12-24 09:31:55' },
  { id: 4, user: 'Ananya Rao', action: 'APPROVAL_APPROVED', detail: 'APR-115 Workflow Change approved', time: '2025-12-23 16:20:40' },
  { id: 5, user: 'Vikram Singh', action: 'RELEASE_PUBLISHED', detail: 'REL-2.4.0 published to production', time: '2025-12-20 18:05:12' },
  { id: 6, user: 'admin', action: 'ROLE_UPDATED', detail: 'Karan Mehta set to Inactive', time: '2025-12-10 11:20:33' },
]

export const CHAT_GROUPS = [
  { id: 'g1', name: 'Core Banking Portal', code: 'PRJ-101', unread: 3, messages: [
    { from: 'Priya Sharma', time: '10:02', text: 'Heads up — TCK-2049 double-debit repro is consistent on staging.' },
    { from: 'Rahul Verma', time: '10:15', text: 'Picked it up. Adding an idempotency key on the payment endpoint.' },
    { ticket: 'TCK-2049', from: 'System', time: '10:16' },
    { from: 'Ananya Rao', time: '10:30', text: 'Please attach the HAR file to the ticket before EOD.' },
    { from: 'Rahul Verma', time: '10:31', text: 'Done — uploaded to TCK-2049.' },
  ]},
  { id: 'g2', name: 'Mobile Banking App', code: 'PRJ-102', unread: 0, messages: [
    { from: 'Vikram Singh', time: '09:12', text: 'Android 14 crash rate spiked after v3.8.1 rollout.' },
    { ticket: 'TCK-2044', from: 'System', time: '09:13' },
    { from: 'Sneha Kulkarni', time: '09:40', text: 'Root cause found — biometric callback not cleared on pause.' },
  ]},
  { id: 'g3', name: 'General QA', code: null, unread: 1, messages: [
    { from: 'Aditi Malhotra', time: 'Yesterday', text: 'Reminder: regression cycle for v2.4 starts Monday.' },
    { from: 'Meera Iyer', time: 'Yesterday', text: 'Claims engine freeze is still on hold until sign-off.' },
  ]},
]

export const TICKET_COMMENTS = [
  { user: 'Priya Sharma', time: '2025-12-24 09:10', text: 'Reproduced on staging with Chrome 131. Steps are in the description.' },
  { user: 'Rahul Verma', time: '2025-12-24 11:45', text: 'Fix pushed to feature branch. Adding regression test now.' },
]

export const TICKET_ACTIVITY = [
  { time: '2025-12-24 11:45', actor: 'Rahul Verma', action: 'changed status from Open to In Progress' },
  { time: '2025-12-23 16:02', actor: 'Priya Sharma', action: 'raised the ticket' },
  { time: '2025-12-23 16:20', actor: 'System', action: 'assigned to Rahul Verma based on component' },
]

export const CHART_TREND = [
  { week: 'W47', raised: 14, resolved: 11 }, { week: 'W48', raised: 18, resolved: 15 },
  { week: 'W49', raised: 12, resolved: 14 }, { week: 'W50', raised: 22, resolved: 18 },
  { week: 'W51', raised: 17, resolved: 16 }, { week: 'W52', raised: 9, resolved: 12 },
]

export const SEVERITY_DATA = [
  { name: 'Critical', value: 4, color: '#ef4444' },
  { name: 'High', value: 9, color: '#f97316' },
  { name: 'Medium', value: 14, color: '#eab308' },
  { name: 'Low', value: 11, color: '#22c55e' },
]

export const RELEASE_DENSITY = [
  { release: 'v2.1', bugs: 38 }, { release: 'v2.2', bugs: 29 },
  { release: 'v2.3', bugs: 21 }, { release: 'v2.4', bugs: 12 },
]

export const WORKFLOW_STEPS = [
  { id: 1, name: 'QA Verification', approver: 'QA Head', required: true },
  { id: 2, name: 'Release Sign-off', approver: 'Release Manager', required: true },
  { id: 3, name: 'Compliance Review', approver: 'Compliance', required: false },
]
