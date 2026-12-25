export function Badge({ children, color = 'bg-slate-100 text-slate-600' }) {
  return <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-medium ${color}`}>{children}</span>
}

export const SEVERITY_COLORS = {
  Critical: 'bg-red-100 text-red-700', High: 'bg-orange-100 text-orange-700',
  Medium: 'bg-yellow-100 text-yellow-700', Low: 'bg-green-100 text-green-700',
}

export const STATUS_COLORS = {
  Open: 'bg-slate-200 text-slate-700', Picked: 'bg-blue-100 text-blue-700',
  'In Progress': 'bg-indigo-100 text-indigo-700', Resolved: 'bg-emerald-100 text-emerald-700',
  Reverification: 'bg-purple-100 text-purple-700', Closed: 'bg-slate-800 text-white',
}

export function Modal({ open, onClose, title, children, wide }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4" onClick={onClose}>
      <div className={`bg-white rounded-xl shadow-xl w-full ${wide ? 'max-w-2xl' : 'max-w-md'} animate-fade-in`} onClick={e => e.stopPropagation()}>
        <div className="flex items-center justify-between px-5 py-4 border-b border-slate-200">
          <h3 className="font-semibold text-slate-900">{title}</h3>
          <button onClick={onClose} className="text-slate-400 hover:text-slate-600 text-xl leading-none">&times;</button>
        </div>
        <div className="p-5">{children}</div>
      </div>
    </div>
  )
}
