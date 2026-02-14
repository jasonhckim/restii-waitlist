'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Plus,
  Trash2,
  Grid3X3,
  ZoomIn,
  ZoomOut,
  Save,
  FolderOpen,
  ChevronDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import type { TableShape } from '@/types';

interface EditorToolbarProps {
  isEditMode: boolean;
  snapToGrid: boolean;
  zoom: number;
  hasChanges: boolean;
  selectedTableId: string | null;
  onToggleSnap: () => void;
  onZoomIn: () => void;
  onZoomOut: () => void;
  onResetZoom: () => void;
  onAddTable: (shape?: TableShape) => void;
  onDeleteTable: () => void;
  onSaveLayout: () => void;
  onLoadLayout: () => void;
}

const shapeOptions: { value: TableShape; label: string; icon: string }[] = [
  { value: 'circle', label: 'Circle', icon: '●' },
  { value: 'square', label: 'Square', icon: '■' },
  { value: 'rectangle', label: 'Rectangle', icon: '▬' },
  { value: 'booth', label: 'Booth', icon: '🛋️' },
  { value: 'oval', label: 'Oval', icon: '⬮' },
  { value: 'high-top', label: 'High Top', icon: '◉' },
  { value: 'bar', label: 'Bar', icon: '━' },
];

export function EditorToolbar({
  isEditMode,
  snapToGrid,
  zoom,
  hasChanges,
  selectedTableId,
  onToggleSnap,
  onZoomIn,
  onZoomOut,
  onResetZoom,
  onAddTable,
  onDeleteTable,
  onSaveLayout,
  onLoadLayout,
}: EditorToolbarProps) {
  if (!isEditMode) return null;

  return (
    <div className="flex items-center gap-2 p-2 bg-muted/50 rounded-lg border border-border">
      {/* Table Actions */}
      <div className="flex items-center gap-1 pr-2 border-r border-border">
        <div className="flex">
          <Button
            variant="outline"
            size="sm"
            onClick={() => onAddTable()}
            className="gap-2 rounded-r-none"
          >
            <Plus className="h-4 w-4" />
            Add Table
          </Button>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button
                variant="outline"
                size="sm"
                className="rounded-l-none border-l-0 px-1.5"
              >
                <ChevronDown className="h-3.5 w-3.5" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="start">
              {shapeOptions.map((option) => (
                <DropdownMenuItem
                  key={option.value}
                  onClick={() => onAddTable(option.value)}
                  className="gap-2"
                >
                  <span className="w-5 text-center">{option.icon}</span>
                  {option.label}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
        <Button
          variant="outline"
          size="sm"
          onClick={onDeleteTable}
          disabled={!selectedTableId}
          className="gap-2 text-red-600 hover:text-red-700 hover:bg-red-50"
        >
          <Trash2 className="h-4 w-4" />
          Delete
        </Button>
      </div>

      {/* Grid Snap */}
      <div className="flex items-center gap-1 pr-2 border-r border-border">
        <Button
          variant={snapToGrid ? 'default' : 'outline'}
          size="sm"
          onClick={onToggleSnap}
          className="gap-2"
        >
          <Grid3X3 className="h-4 w-4" />
          Snap
          <Badge
            variant="secondary"
            className={cn(
              'text-xs px-1',
              snapToGrid ? 'bg-white/20' : ''
            )}
          >
            {snapToGrid ? 'ON' : 'OFF'}
          </Badge>
        </Button>
      </div>

      {/* Zoom Controls */}
      <div className="flex items-center gap-1 pr-2 border-r border-border">
        <Button
          variant="outline"
          size="sm"
          onClick={onZoomOut}
          disabled={zoom <= 0.5}
        >
          <ZoomOut className="h-4 w-4" />
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onResetZoom}
          className="w-16"
        >
          {Math.round(zoom * 100)}%
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onZoomIn}
          disabled={zoom >= 2}
        >
          <ZoomIn className="h-4 w-4" />
        </Button>
      </div>

      {/* Layout Actions */}
      <div className="flex items-center gap-1">
        <Button
          variant="outline"
          size="sm"
          onClick={onSaveLayout}
          className={cn('gap-2', hasChanges && 'border-amber-400 bg-amber-50')}
        >
          <Save className="h-4 w-4" />
          Save Layout
          {hasChanges && (
            <Badge variant="secondary" className="text-xs bg-amber-200">
              Unsaved
            </Badge>
          )}
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={onLoadLayout}
          className="gap-2"
        >
          <FolderOpen className="h-4 w-4" />
          Load
        </Button>
      </div>
    </div>
  );
}
