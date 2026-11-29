import { clsx } from 'clsx'

interface ChatMessageProps {
  role: 'user' | 'assistant'
  text: string
}

export function ChatMessage({ role, text }: ChatMessageProps) {
  return (
    <div
      className={clsx(
        'flex',
        role === 'user' ? 'justify-end' : 'justify-start',
      )}
    >
      <div
        className={clsx(
          'max-w-[85%] rounded-2xl px-3.5 py-2 text-sm leading-relaxed whitespace-pre-wrap',
          role === 'user'
            ? 'rounded-br-sm bg-accent text-canvas'
            : 'glass rounded-bl-sm text-ink',
        )}
      >
        {text}
      </div>
    </div>
  )
}
