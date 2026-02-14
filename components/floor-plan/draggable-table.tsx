'use client';

import { useState, useRef, useEffect } from 'react';
import { cn } from '@/lib/utils';
import type { Table, TableShape, TableStatus } from '@/types';

interface DraggableTableProps {
  table: Table;
  isSelected: boolean;
  isEditMode: boolean;
  snapToGrid: boolean;
  gridSize: number;
  onClick: () => void;
  onPositionChange: (position: { x: number; y: number }) => void;
}

const tableStatusConfig: Record<TableStatus, { color: string; bgColor: string; borderColor: string }> = {
  available: {
    color: 'text-gray-700',
    bgColor: 'bg-gray-100',
    borderColor: 'border-gray-300',
  },
  reserved: {
    color: 'text-blue-700',
    bgColor: 'bg-blue-100',
    borderColor: 'border-blue-400',
  },
  occupied: {
    color: 'text-amber-700',
    bgColor: 'bg-amber-100',
    borderColor: 'border-amber-400',
  },
  finishing: {
    color: 'text-green-700',
    bgColor: 'bg-green-100',
    borderColor: 'border-green-400',
  },
  blocked: {
    color: 'text-red-700',
    bgColor: 'bg-red-50',
    borderColor: 'border-red-400 border-dashed',
  },
};

const shapeSizes: Record<TableShape, { width: number; height: number }> = {
  circle: { width: 80, height: 80 },
  square: { width: 80, height: 80 },
  rectangle: { width: 120, height: 70 },
  booth: { width: 110, height: 70 },
  oval: { width: 110, height: 70 },
  'high-top': { width: 56, height: 56 },
  bar: { width: 150, height: 50 },
};

function getShapeClasses(shape: TableShape): string {
  switch (shape) {
    case 'circle':
      return 'rounded-full';
    case 'square':
      return 'rounded-lg';
    case 'rectangle':
      return 'rounded-lg';
    case 'booth':
      return 'rounded-t-2xl rounded-b-md';
    case 'oval':
      return 'rounded-[50%]';
    case 'high-top':
      return 'rounded-full';
    case 'bar':
      return 'rounded-full';
    default:
      return 'rounded-lg';
  }
}

/** Renders a small decorative element to distinguish booths (back cushion) */
function BoothDecoration({ color }: { color: string }) {
  return (
    <div
      className={cn(
        'absolute -top-2 left-2 right-2 h-2.5 rounded-t-xl border-2 border-b-0',
        color
      )}
    />
  );
}

/** Renders decorative bar stools for bar tables */
function BarStools() {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <div
          key={i}
          className="absolute -bottom-2.5 w-3 h-3 rounded-full bg-gray-300 border border-gray-400"
          style={{ left: `${15 + i * 30}%` }}
        />
      ))}
    </>
  );
}

export function DraggableTable({
  table,
  isSelected,
  isEditMode,
  snapToGrid,
  gridSize,
  onClick,
  onPositionChange,
}: DraggableTableProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [localPosition, setLocalPosition] = useState(table.position);
  const tableRef = useRef<HTMLDivElement>(null);

  const config = tableStatusConfig[table.status];
  const shapeClasses = getShapeClasses(table.shape);
  const size = shapeSizes[table.shape];

  // Update local position when table prop changes
  useEffect(() => {
    setLocalPosition(table.position);
  }, [table.position]);

  // Snap position to grid
  const snapPosition = (pos: { x: number; y: number }) => {
    if (!snapToGrid) return pos;
    return {
      x: Math.round(pos.x / gridSize) * gridSize,
      y: Math.round(pos.y / gridSize) * gridSize,
    };
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!isEditMode) {
      onClick();
      return;
    }

    e.preventDefault();
    e.stopPropagation();

    const rect = tableRef.current?.getBoundingClientRect();
    if (!rect) return;

    setDragOffset({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
    setIsDragging(true);
    onClick();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging || !isEditMode) return;

    const parent = tableRef.current?.parentElement;
    if (!parent) return;

    const parentRect = parent.getBoundingClientRect();
    const newX = e.clientX - parentRect.left - dragOffset.x;
    const newY = e.clientY - parentRect.top - dragOffset.y;

    // Clamp to parent bounds
    const clampedX = Math.max(0, Math.min(newX, parentRect.width - size.width));
    const clampedY = Math.max(0, Math.min(newY, parentRect.height - size.height));

    setLocalPosition({ x: clampedX, y: clampedY });
  };

  const handleMouseUp = () => {
    if (!isDragging) return;

    setIsDragging(false);
    const snappedPosition = snapPosition(localPosition);
    setLocalPosition(snappedPosition);
    onPositionChange(snappedPosition);
  };

  // Add/remove global mouse listeners
  useEffect(() => {
    if (isDragging) {
      window.addEventListener('mousemove', handleMouseMove);
      window.addEventListener('mouseup', handleMouseUp);
    }

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, localPosition]);

  const isHighTop = table.shape === 'high-top';

  return (
    <div
      ref={tableRef}
      className="absolute"
      style={{
        left: localPosition.x,
        top: localPosition.y,
        width: size.width,
        height: size.height,
      }}
    >
      {/* Booth back decoration */}
      {table.shape === 'booth' && <BoothDecoration color={config.borderColor} />}

      {/* Bar stools */}
      {table.shape === 'bar' && <BarStools />}

      {/* Main table shape */}
      <div
        className={cn(
          'w-full h-full flex flex-col items-center justify-center border-2 transition-shadow',
          config.bgColor,
          config.borderColor,
          config.color,
          shapeClasses,
          isEditMode && 'cursor-move',
          isSelected && 'ring-2 ring-primary ring-offset-2',
          isDragging && 'opacity-80 shadow-lg z-50',
          table.shape === 'high-top' && 'border-[3px]'
        )}
        onMouseDown={handleMouseDown}
      >
        <span className={cn('font-bold', isHighTop ? 'text-[10px]' : 'text-sm')}>
          {table.number}
        </span>
        {!isHighTop && (
          <span className="text-xs opacity-75">{table.capacity}</span>
        )}
      </div>

      {/* Resize handles (visual only for now) */}
      {isEditMode && isSelected && (
        <>
          <div className="absolute -top-1 -left-1 w-2 h-2 bg-primary rounded-full" />
          <div className="absolute -top-1 -right-1 w-2 h-2 bg-primary rounded-full" />
          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-primary rounded-full" />
          <div className="absolute -bottom-1 -right-1 w-2 h-2 bg-primary rounded-full" />
        </>
      )}
    </div>
  );
}
