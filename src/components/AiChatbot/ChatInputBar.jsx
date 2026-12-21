import { Send } from 'lucide-react'

export default function ChatInputBar({ input, isLoading, onChange, onSend }) {
  return (
    <div className="p-4 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
      <div className="flex items-center gap-2 relative bg-slate-50 dark:bg-slate-800/50 p-1.5 rounded-xl border border-slate-200 dark:border-slate-700 focus-within:border-sky-500 dark:focus-within:border-sky-500 transition-colors">
        <input
          type="text"
          value={input}
          onChange={(e) => onChange(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && onSend()}
          placeholder="Ask about my skills, projects..."
          className="flex-1 bg-transparent text-slate-900 dark:text-white text-sm pl-3 pr-10 py-2 focus:outline-none"
        />
        <button
          onClick={() => onSend()}
          disabled={!input.trim() || isLoading}
          className="absolute right-2 p-2 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-500 hover:from-sky-400 hover:to-indigo-400 shadow-sm text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          <Send size={16} className="ml-0.5" />
        </button>
      </div>
    </div>
  )
}
