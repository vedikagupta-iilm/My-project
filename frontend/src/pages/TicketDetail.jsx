import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft, Paperclip, Send, CheckCircle2, PlayCircle, SearchCheck,
  Lock, MessageSquareWarning, RotateCcw, UserPlus,
} from 'lucide-react'
import { TICKETS, TICKET_STATUSES, TICKET_COMMENTS, TICKET_ACTIVITY } from '../data/mock.js'
import { Badge, SEVERITY_COLORS, STATUS_COLORS } from '../components/ui.jsx'

const NEXT_ACTIONS = {
  Open: [{ label: 'Pick Ticket', icon: PlayCircle, to: 'Picked' }],
  Picked: [{ label: 'Start Work', icon: PlayCircle, to: 'In Progress' }],
  'In Progress': [{ label: 'Mark Resolved', icon: CheckCircle2, to: 'Resolved' }],
  Resolved: [{ label: 'Send for Reverification', icon: SearchCheck, to: 'Reverification' }],
  Reverification: [{ label: 'Close Ticket', icon: Lock, to: 'Closed' }, { label: 'Reopen', icon: RotateCcw, to: 'In Progress' }],
  Closed: [],
}

export default function TicketDetail() {
  const { id } = useParams()
  const base = TICKETS.find(t => t.id === id) || TICKETS[0]
  const [ticket, setTicket] = useState(base)
  const [comment, setComment] = useState('')
  const [comments, setComments] = useState(TICKET_COMMENTS)
  const [activity, setActivity] = useState(TICKET_ACTIVITY)

  const moveStatus = (to) => {
    setTicket(t => ({ ...t, status: to, updated: new Date().toISOString().slice(0, 10) }))
    setActivity(a => [{ time: new Date().toISOString().slice(0, 16).replace('T', ' '), actor: 'You', action: `changed status from ${ticket.status} to ${to}` }, ...a])
  }

  const postComment = (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    setComments(c => [...c, { user: 'You', time: new Date().toISOString().slice(0, 16).replace('T', ' '), text: comment }])
    setComment('')
  }

  return (
    <div className="space-y-6 animate-fade-in max-w-6xl">
      <Link to="/tickets" className="inline-flex items-center gap-1.5 text-sm text-slate-500 hover:text-indigo-600">
        <ArrowLeft className="w-4 h-4" /> Back to tickets
      </Link>

      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-indigo-600">{ticket.id}</span>
              <Badge color={SEVERITY_COLORS[ticket.severity]}>{ticket.severity}</Badge>
              <Badge color={STATUS_COLORS[ticket.status]}>{ticket.status}</Badge>
            </div>
            <h1 className="text-xl font-bold text-slate-900 mt-2">{ticket.title}</h1>
            <div className="flex flex-wrap gap-x-6 gap-y-1 mt-2 text-sm text-slate-500">
              <span>Project: <b className="text-slate-700">{ticket.project}</b></span>
              <span>Reporter: <b className="text-slate-700">{ticket.reporter}</b></span>
              <span>Assignee: <b className="text-slate-700">{ticket.assignee || 'Unassigned'}</b></span>
              <span>Created: {ticket.created}</span>
            </div>
          </div>
          <div className="flex flex-wrap gap-2">
            {(NEXT_ACTIONS[ticket.status] || []).map(a => (
              <button key={a.label} onClick={() => moveStatus(a.to)}
                className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white hover:bg-indigo-700 transition-colors">
                <a.icon className="w-4 h-4" /> {a.label}
              </button>
            ))}
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-slate-300 text-slate-600 hover:bg-slate-50">
              <UserPlus className="w-4 h-4" /> Assign
            </button>
            <button className="flex items-center gap-1.5 px-3 py-2 rounded-lg text-sm font-medium border border-slate-300 text-slate-600 hover:bg-slate-50">
              <MessageSquareWarning className="w-4 h-4" /> Escalate
            </button>
          </div>
        </div>
        <p className="mt-4 text-sm text-slate-600 leading-relaxed bg-slate-50 rounded-lg p-4">{ticket.desc}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          {ticket.labels.map(l => <span key={l} className="text-xs bg-slate-100 text-slate-600 px-2 py-1 rounded-md">#{l}</span>)}
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="xl:col-span-2 space-y-6">
          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900 mb-4 flex items-center gap-2"><Paperclip className="w-4 h-4" /> Attachments</h3>
            <div className="border-2 border-dashed border-slate-200 rounded-lg p-6 text-center text-sm text-slate-400 hover:border-indigo-300 transition-colors cursor-pointer">
              Drop files here or click to upload screenshots, logs, HAR files…
            </div>
          </div>

          <div className="bg-white rounded-xl border border-slate-200 p-5">
            <h3 className="font-semibold text-slate-900 mb-4">Comments ({comments.length})</h3>
            <div className="space-y-4 mb-4">
              {comments.map((c, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-700 flex items-center justify-center text-xs font-bold shrink-0">
                    {c.user.split(' ').map(w => w[0]).slice(0, 2).join('')}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 text-sm">
                      <span className="font-medium text-slate-900">{c.user}</span>
                      <span className="text-xs text-slate-400">{c.time}</span>
                    </div>
                    <p className="text-sm text-slate-600 mt-0.5">{c.text}</p>
                  </div>
                </div>
              ))}
            </div>
            <form onSubmit={postComment} className="flex gap-2">
              <input value={comment} onChange={e => setComment(e.target.value)} placeholder="Write a comment…"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500" />
              <button type="submit" className="px-3 py-2 rounded-lg bg-indigo-600 text-white hover:bg-indigo-700"><Send className="w-4 h-4" /></button>
            </form>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-5 h-fit">
          <h3 className="font-semibold text-slate-900 mb-4">Activity Timeline</h3>
          <div className="space-y-4">
            {activity.map((a, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <div className={`w-2.5 h-2.5 rounded-full mt-1.5 ${i === 0 ? 'bg-indigo-500' : 'bg-slate-300'}`} />
                  {i < activity.length - 1 && <div className="w-px flex-1 bg-slate-200 mt-1" />}
                </div>
                <div className="pb-2">
                  <div className="text-sm text-slate-700">{a.action}</div>
                  <div className="text-xs text-slate-400">{a.actor} &middot; {a.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 pt-4 border-t border-slate-200">
            <div className="text-xs font-medium text-slate-500 mb-2">Workflow stages</div>
            <div className="flex flex-wrap gap-1.5">
              {TICKET_STATUSES.map(s => (
                <span key={s} className={`text-[11px] px-2 py-1 rounded ${s === ticket.status ? 'bg-indigo-600 text-white' : 'bg-slate-100 text-slate-500'}`}>{s}</span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
