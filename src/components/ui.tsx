import type { ReactNode, ButtonHTMLAttributes, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'

export const Card = ({ title, children, actions }: { title?: string; children: ReactNode; actions?: ReactNode }) => (
  <section className="bg-white border border-gray-200 rounded-lg shadow-sm p-5 mb-5">
    {(title || actions) && (
      <div className="flex items-center justify-between mb-3 gap-3 flex-wrap">
        {title && <h2 className="text-lg font-semibold text-ink">{title}</h2>}
        <div className="flex gap-2 flex-wrap">{actions}</div>
      </div>
    )}
    {children}
  </section>
)

export const Button = ({ variant = 'primary', className = '', ...p }: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'ghost' | 'danger' }) => {
  const v = { primary: 'bg-brand text-white hover:bg-brand-dark', ghost: 'border border-gray-300 hover:bg-gray-50', danger: 'border border-red-300 text-red-700 hover:bg-red-50' }[variant]
  return <button {...p} className={`px-3 py-2 rounded text-sm font-medium disabled:opacity-50 ${v} ${className}`} />
}

export const Field = ({ label, children }: { label: string; children: ReactNode }) => (
  <label className="block text-sm mb-3"><span className="block font-medium mb-1">{label}</span>{children}</label>
)

const inputCls = 'w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-brand'
export const Input = (p: InputHTMLAttributes<HTMLInputElement>) => <input {...p} className={`${inputCls} ${p.className ?? ''}`} />
export const Select = (p: SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={`${inputCls} ${p.className ?? ''}`} />
export const TextArea = (p: TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...p} className={`${inputCls} ${p.className ?? ''}`} />

export const Badge = ({ children, tone = 'gray' }: { children: ReactNode; tone?: 'gray' | 'green' | 'red' | 'amber' }) => {
  const t = { gray: 'bg-gray-100 text-gray-700', green: 'bg-green-100 text-green-800', red: 'bg-red-100 text-red-800', amber: 'bg-amber-100 text-amber-800' }[tone]
  return <span className={`inline-block text-xs px-2 py-0.5 rounded ${t}`}>{children}</span>
}

export const Empty = ({ children }: { children: ReactNode }) => <p className="text-sm text-gray-500 italic">{children}</p>
