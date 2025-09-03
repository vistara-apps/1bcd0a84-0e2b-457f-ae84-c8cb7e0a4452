'use client';

import React, { useState } from 'react';
import { cn } from '@/app/lib/utils';
import { Button } from './ui/Button';
import { Card } from './ui/Card';

type FieldVariant = 'text' | 'number' | 'boolean' | 'image';

interface DataFieldInputProps {
  variant: FieldVariant;
  label: string;
  value?: any;
  onChange?: (value: any) => void;
  placeholder?: string;
  className?: string;
}

export function DataFieldInput({
  variant,
  label,
  value,
  onChange,
  placeholder,
  className
}: DataFieldInputProps) {
  const [localValue, setLocalValue] = useState(value);

  const handleChange = (newValue: any) => {
    setLocalValue(newValue);
    onChange?.(newValue);
  };

  const renderInput = () => {
    switch (variant) {
      case 'text':
        return (
          <input
            type="text"
            value={localValue || ''}
            onChange={(e) => handleChange(e.target.value)}
            placeholder={placeholder}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        );

      case 'number':
        return (
          <input
            type="number"
            value={localValue || ''}
            onChange={(e) => handleChange(Number(e.target.value))}
            placeholder={placeholder}
            className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-500"
          />
        );

      case 'boolean':
        return (
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              checked={localValue || false}
              onChange={(e) => handleChange(e.target.checked)}
              className="w-4 h-4 text-purple-600 bg-white/10 border-white/20 rounded focus:ring-purple-500"
            />
            <span className="text-white/80">Enable</span>
          </div>
        );

      case 'image':
        return (
          <div className="space-y-2">
            <input
              type="url"
              value={localValue || ''}
              onChange={(e) => handleChange(e.target.value)}
              placeholder={placeholder || "Enter image URL"}
              className="w-full px-3 py-2 bg-white/10 border border-white/20 rounded-md text-white placeholder-white/60 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
            {localValue && (
              <div className="w-full h-32 bg-white/5 border border-white/20 rounded-md overflow-hidden">
                <img
                  src={localValue}
                  alt="Preview"
                  className="w-full h-full object-cover"
                  onError={() => handleChange('')}
                />
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className={cn('space-y-2', className)}>
      <label className="block text-sm font-medium text-white">
        {label}
      </label>
      {renderInput()}
    </div>
  );
}
