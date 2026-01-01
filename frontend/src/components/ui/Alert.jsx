import { AlertCircle, CheckCircle2, Info } from 'lucide-react'

export default function Alert({ children, variant = 'info', title, icon: Icon }) {
  const variants = {
    success: {
      bg: 'bg-emerald-900/20',
      border: 'border-emerald-800',
      text: 'text-emerald-300',
      icon: CheckCircle2,
    },
    error: {
      bg: 'bg-red-900/20',
      border: 'border-red-800',
      text: 'text-red-300',
      icon: AlertCircle,
    },
    warning: {
      bg: 'bg-amber-900/20',
      border: 'border-amber-800',
      text: 'text-amber-300',
      icon: AlertCircle,
    },
    info: {
      bg: 'bg-blue-900/20',
      border: 'border-blue-800',
      text: 'text-blue-300',
      icon: Info,
    },
  }

  const style = variants[variant]
  const IconComponent = Icon || style.icon

  return (
    <div className={`${style.bg} border ${style.border} rounded-lg p-4 animate-fadeIn`}>
      <div className="flex gap-3">
        <div className={`${style.text} flex-shrink-0 mt-0.5`}>
          <IconComponent size={20} />
        </div>
        <div className={`${style.text}`}>
          {title && <h3 className="font-semibold mb-1">{title}</h3>}
          <div className="text-sm">{children}</div>
        </div>
      </div>
    </div>
  )
}
