import type { ReactElement } from 'react';
import { cn } from '@/lib/cn';
import { PixelIcon } from '@/ui';
import { TOOLS, type PaintTool } from './logic';

export interface ToolBoxProps {
  tool: PaintTool;
  onSelect: (tool: PaintTool) => void;
  /** Double-clicking the eraser clears the drawing (the status bar says so). */
  onClear: () => void;
}

// The line-width box under the tools highlights the active pen.
const WIDTHS: readonly { tool: PaintTool; className: string }[] = [
  { tool: 'pencil', className: 'h-2' },
  { tool: 'brush', className: 'h-4' },
  { tool: 'eraser', className: 'h-7' },
];

/** The 16 tools in two columns, and the pen-width box. */
export function ToolBox({ tool, onSelect, onClear }: ToolBoxProps): ReactElement {
  return (
    <div className="flex w-56 shrink-0 flex-col items-center gap-6 pt-2">
      <div role="radiogroup" aria-label="Tools" className="grid grid-cols-2 gap-1">
        {TOOLS.map((item) => {
          const isChecked = item.id === tool;
          return (
            <button
              key={item.id}
              type="button"
              role="radio"
              aria-checked={isChecked}
              aria-label={item.label}
              title={item.label}
              onClick={() => {
                onSelect(item.id);
              }}
              onDoubleClick={item.id === 'eraser' ? onClear : undefined}
              className={cn(
                'flex size-25 cursor-pointer items-center justify-center border-0 bg-face p-0 focus-dotted',
                isChecked ? 'paint-tool-checked bevel-pressed' : 'bevel-raised',
              )}
            >
              <PixelIcon kind={item.id} size={16} />
            </button>
          );
        })}
      </div>
      <div
        aria-hidden="true"
        className="box-border flex h-62 w-44 flex-col items-center justify-center gap-8 bevel-status"
      >
        {WIDTHS.map((width) => (
          <span
            key={width.tool}
            className={cn('w-26', width.className, width.tool === tool ? 'bg-navy' : 'bg-black')}
          />
        ))}
      </div>
    </div>
  );
}
