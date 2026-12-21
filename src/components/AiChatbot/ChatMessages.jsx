import { Bot } from 'lucide-react'
import ReactMarkdown from 'react-markdown'

const QUICK_QUESTIONS = [
  'Who is Siratim?',
  'Why should we hire Siratim?',
  'What are his skills?',
  'What are his best projects?',
]

export default function ChatMessages({ messages, isLoading, onQuickSelect, messagesEndRef }) {
  return (
    <div
      className="flex-1 overflow-y-auto overflow-x-hidden min-h-0 p-4 space-y-4 bg-slate-50 dark:bg-[#07090f] custom-scrollbar overscroll-contain touch-pan-y"
      onWheel={(e) => e.stopPropagation()}
      onTouchMove={(e) => e.stopPropagation()}
    >
      {messages.map((msg, index) => (
        <div key={index} className={`flex gap-2 w-full ${msg.role === 'user' ? 'justify-end' : 'justify-center'}`}>
          {msg.role === 'assistant' && (
            <div className="w-8 h-8 rounded-full bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center flex-shrink-0">
              <Bot size={16} className="text-sky-600 dark:text-sky-400" />
            </div>
          )}
          <div
            className={`rounded-2xl px-4 py-3 text-sm ${
              msg.role === 'user'
                ? 'bg-indigo-500 text-white rounded-tr-sm max-w-[85%]'
                : 'flex-1 min-w-0 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 rounded-tl-sm border border-slate-100 dark:border-slate-700 shadow-sm'
            }`}
          >
            {msg.role === 'assistant' ? (
              <div className="prose prose-sm dark:prose-invert max-w-none prose-p:leading-relaxed prose-pre:bg-slate-800 prose-pre:text-slate-100 break-words overflow-x-auto w-full">
                <ReactMarkdown>{msg.content}</ReactMarkdown>
              </div>
            ) : (
              msg.content
            )}
          </div>
          {msg.role === 'assistant' && <div className="w-8 h-8 flex-shrink-0" />}
        </div>
      ))}

      {messages.length === 1 && !isLoading && (
        <div className="flex flex-wrap gap-1.5 pl-10">
          {QUICK_QUESTIONS.map((q) => (
            <button
              key={q}
              type="button"
              onClick={() => onQuickSelect(q)}
              className="text-[11px] font-medium px-2.5 py-1.5 rounded-lg bg-white dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-sky-600 dark:text-sky-400 hover:border-sky-400 dark:hover:border-sky-500 hover:bg-sky-50 dark:hover:bg-sky-500/10 transition-colors text-left"
            >
              {q}
            </button>
          ))}
        </div>
      )}

      {isLoading && (
        <div className="flex gap-2 justify-start">
          <div className="w-8 h-8 rounded-full bg-sky-100 dark:bg-sky-900/30 flex items-center justify-center flex-shrink-0">
            <Bot size={16} className="text-sky-600 dark:text-sky-400" />
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-2xl rounded-tl-sm px-4 py-3 border border-slate-100 dark:border-slate-700 shadow-sm flex items-center gap-1">
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" />
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }} />
            <span className="w-1.5 h-1.5 bg-sky-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }} />
          </div>
        </div>
      )}
      <div ref={messagesEndRef} />
    </div>
  )
}
