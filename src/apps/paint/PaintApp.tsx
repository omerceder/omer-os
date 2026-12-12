import type { ReactElement } from 'react';
import { MenuBar, StatusBar, StatusBarCell, type MenuBarMenu } from '@/ui';
import { PaintCanvas } from './PaintCanvas';
import { Palette } from './Palette';
import { ToolBox } from './ToolBox';
import { usePaint } from './usePaint';

const MENUS: readonly MenuBarMenu[] = [
  { id: 'file', label: 'File', mnemonic: 'F' },
  { id: 'edit', label: 'Edit', mnemonic: 'E' },
  { id: 'view', label: 'View', mnemonic: 'V' },
  { id: 'image', label: 'Image', mnemonic: 'I' },
  { id: 'colors', label: 'Colors', mnemonic: 'C' },
  { id: 'help', label: 'Help', mnemonic: 'H' },
];

/** Pixel Paint. */
export function PaintApp(): ReactElement {
  const paint = usePaint();
  return (
    <div className="box-border flex min-h-0 grow flex-col bg-face text-13 text-black select-none">
      <MenuBar menus={MENUS} />
      <div className="flex min-h-0 grow gap-4 px-3">
        <ToolBox tool={paint.tool} onSelect={paint.selectTool} onClear={paint.clear} />
        <PaintCanvas
          strokes={paint.strokes}
          liveStroke={paint.liveStroke}
          handlers={paint.canvas}
        />
      </div>
      <Palette colourIndex={paint.colourIndex} onSelect={paint.selectColour} />
      <StatusBar className="px-3 pt-0 pb-2">
        <StatusBarCell isFlexible className="py-3">
          For Help, click Help Topics on the Help Menu. Double-click the eraser to clear.
        </StatusBarCell>
        <StatusBarCell className="w-90 py-3">{paint.coords}</StatusBarCell>
      </StatusBar>
    </div>
  );
}
