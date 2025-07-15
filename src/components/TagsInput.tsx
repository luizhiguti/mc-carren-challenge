// components/TagsInput.tsx
'use client'
import { KeyboardEvent, useState } from 'react'

export default function TagsInput({
  value,
  onChange,
  placeholder = '',
}: {
  value: string[]
  onChange: (newTags: string[]) => void
  placeholder?: string
}) {
  const [input, setInput] = useState('')

  const addTag = (tag: string) => {
    const t = tag.trim()
    if (t && !value.includes(t)) onChange([...value, t])
  }

  const onKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === 'Tab' || e.key === ',') {
      e.preventDefault()
      addTag(input)
      setInput('')
    } else if (e.key === 'Backspace' && !input && value.length) {
      onChange(value.slice(0, -1))
    }
  }

  return (
    <div className="flex flex-col flex-wrap gap-1 p-1 border rounded">
      {value.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {value.map((tag, idx) => (
            <div
              key={idx}
              className="flex items-center bg-gray-200 text-gray-800 px-2 py-1 rounded-full text-sm"
            >
              {tag}
              <button
                type="button"
                className="ml-1 text-gray-600 hover:text-gray-900 cursor-pointer"
                onClick={() => onChange(value.filter((_, i) => i !== idx))}
              >
                &times;
              </button>
            </div>
          ))}
        </div>
      )}

      <input
        className="flex-1 min-w-[100px] p-1 focus:outline-none"
        value={input}
        onChange={e => setInput(e.target.value)}
        onKeyDown={onKeyDown}
        placeholder={placeholder}
      />
    </div>
  )
}
