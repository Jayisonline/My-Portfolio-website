import React, { useState } from 'react';
import { Pencil, Check, X } from 'lucide-react';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

export default function EditableText({
  value,
  onSave,
  as: Tag = 'span',
  className = '',
  editable = false,
  multiline = false
}) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(value);

  if (!editable) {
    return <Tag className={className}>{value}</Tag>;
  }

  if (editing) {
    const InputComponent = multiline ? Textarea : Input;
    return (
      <div className="flex items-start gap-2 w-full">
        <InputComponent
          value={draft}
          onChange={(e) => setDraft(e.target.value)}
          className="bg-[#1A1A1F] border-[#2A2A30] text-[#F5F5F7] flex-1"
          autoFocus
          rows={multiline ? 4 : undefined}
          onKeyDown={(e) => {
            if (e.key === 'Enter' && !multiline) {
              onSave(draft);
              setEditing(false);
            }
            if (e.key === 'Escape') {
              setDraft(value);
              setEditing(false);
            }
          }}
        />
        <button
          onClick={() => { onSave(draft); setEditing(false); }}
          className="p-2 bg-[#CDFF50] text-[#050505] rounded-lg hover:bg-[#d8ff6b] transition-colors"
        >
          <Check className="w-4 h-4" />
        </button>
        <button
          onClick={() => { setDraft(value); setEditing(false); }}
          className="p-2 bg-[#1A1A1F] text-[#71717A] rounded-lg hover:bg-[#2A2A30] transition-colors"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div className="group relative inline-flex items-start gap-2 cursor-pointer" onClick={() => setEditing(true)}>
      <Tag className={className}>{value}</Tag>
      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1.5 bg-[#CDFF50]/10 text-[#CDFF50] rounded-md mt-1">
        <Pencil className="w-3.5 h-3.5" />
      </span>
    </div>
  );
}
