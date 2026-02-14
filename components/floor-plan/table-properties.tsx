'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { X, Trash2 } from 'lucide-react';
import { cn } from '@/lib/utils';
import type { Table, TableShape } from '@/types';

interface TablePropertiesProps {
  table: Table;
  onUpdate: (updates: Partial<Table>) => void;
  onDelete: () => void;
  onClose: () => void;
}

const SHAPE_OPTIONS: { value: TableShape; label: string; icon: string; desc: string }[] = [
  { value: 'circle', label: 'Circle', icon: '●', desc: 'Round table' },
  { value: 'square', label: 'Square', icon: '■', desc: '4-sided equal' },
  { value: 'rectangle', label: 'Rectangle', icon: '▬', desc: 'Long table' },
  { value: 'booth', label: 'Booth', icon: '🛋️', desc: 'Bench seating' },
  { value: 'oval', label: 'Oval', icon: '⬮', desc: 'Elliptical table' },
  { value: 'high-top', label: 'High Top', icon: '◉', desc: 'Small cocktail' },
  { value: 'bar', label: 'Bar', icon: '━', desc: 'Counter seating' },
];

function ShapePreview({ shape, isSelected }: { shape: TableShape; isSelected: boolean }) {
  const baseClasses = cn(
    'border-2 transition-all',
    isSelected
      ? 'border-primary bg-primary/10'
      : 'border-gray-300 bg-gray-50'
  );

  switch (shape) {
    case 'circle':
      return <div className={cn(baseClasses, 'w-8 h-8 rounded-full')} />;
    case 'square':
      return <div className={cn(baseClasses, 'w-8 h-8 rounded-sm')} />;
    case 'rectangle':
      return <div className={cn(baseClasses, 'w-10 h-6 rounded-sm')} />;
    case 'booth':
      return (
        <div className="relative">
          <div className={cn(baseClasses, 'w-9 h-5 rounded-t-lg rounded-b-sm')} />
          <div className={cn(
            'absolute -top-1 left-0.5 right-0.5 h-1.5 rounded-t-md border-2 border-b-0',
            isSelected ? 'border-primary' : 'border-gray-300'
          )} />
        </div>
      );
    case 'oval':
      return <div className={cn(baseClasses, 'w-10 h-6 rounded-[50%]')} />;
    case 'high-top':
      return <div className={cn(baseClasses, 'w-6 h-6 rounded-full border-[2.5px]')} />;
    case 'bar':
      return (
        <div className="relative">
          <div className={cn(baseClasses, 'w-12 h-4 rounded-full')} />
          <div className="flex justify-between px-1 -mt-0.5">
            {[0, 1, 2].map((i) => (
              <div key={i} className="w-1.5 h-1.5 rounded-full bg-gray-400" />
            ))}
          </div>
        </div>
      );
    default:
      return <div className={cn(baseClasses, 'w-8 h-8 rounded')} />;
  }
}

export function TableProperties({
  table,
  onUpdate,
  onDelete,
  onClose,
}: TablePropertiesProps) {
  const [number, setNumber] = useState(table.number);
  const [capacity, setCapacity] = useState(table.capacity.toString());
  const [shape, setShape] = useState<TableShape>(table.shape);
  const [section, setSection] = useState(table.section);

  // Update local state when table changes
  useEffect(() => {
    setNumber(table.number);
    setCapacity(table.capacity.toString());
    setShape(table.shape);
    setSection(table.section);
  }, [table]);

  const handleSave = () => {
    onUpdate({
      number,
      capacity: parseInt(capacity) || 2,
      shape,
      section,
    });
  };

  return (
    <Card className="w-80 shadow-lg">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base">Table Properties</CardTitle>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Table Number */}
        <div className="space-y-2">
          <Label htmlFor="table-number">Table Number</Label>
          <Input
            id="table-number"
            value={number}
            onChange={(e) => setNumber(e.target.value)}
            placeholder="e.g., T1, 101"
          />
        </div>

        {/* Capacity */}
        <div className="space-y-2">
          <Label htmlFor="capacity">Capacity</Label>
          <Input
            id="capacity"
            type="number"
            min={1}
            max={20}
            value={capacity}
            onChange={(e) => setCapacity(e.target.value)}
          />
        </div>

        {/* Shape - visual grid picker */}
        <div className="space-y-2">
          <Label>Shape</Label>
          <div className="grid grid-cols-4 gap-2">
            {SHAPE_OPTIONS.map((option) => (
              <button
                key={option.value}
                type="button"
                onClick={() => setShape(option.value)}
                className={cn(
                  'flex flex-col items-center gap-1 p-2 rounded-lg border-2 transition-all text-center',
                  shape === option.value
                    ? 'border-primary bg-primary/5'
                    : 'border-transparent bg-muted/50 hover:bg-muted'
                )}
                title={option.desc}
              >
                <ShapePreview shape={option.value} isSelected={shape === option.value} />
                <span className="text-[10px] font-medium leading-tight mt-0.5">{option.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Section */}
        <div className="space-y-2">
          <Label htmlFor="section">Section</Label>
          <Input
            id="section"
            value={section}
            onChange={(e) => setSection(e.target.value)}
            placeholder="e.g., Main Floor, Patio"
          />
        </div>

        {/* Position Display */}
        <div className="pt-2 border-t">
          <p className="text-sm text-muted-foreground">
            Position: ({Math.round(table.position.x)}, {Math.round(table.position.y)})
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-2 pt-2">
          <Button onClick={handleSave} className="flex-1">
            Save Changes
          </Button>
          <Button
            variant="destructive"
            size="icon"
            onClick={onDelete}
            title="Delete Table"
          >
            <Trash2 className="h-4 w-4" />
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
