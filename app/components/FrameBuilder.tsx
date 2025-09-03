'use client';

import React, { useState } from 'react';
import { cn } from '@/app/lib/utils';
import { Button } from './ui/Button';
import { Card, CardHeader, CardTitle, CardContent } from './ui/Card';
import { DataFieldInput } from './DataFieldInput';

type FrameBuilderVariant = 'configure' | 'preview';

interface FrameBuilderProps {
  variant: FrameBuilderVariant;
  className?: string;
}

export function FrameBuilder({ variant, className }: FrameBuilderProps) {
  const [frameData, setFrameData] = useState({
    title: 'My Frame',
    description: 'A custom Farcaster Frame',
    image: '',
    buttonText: 'Click me!',
    enabled: true
  });

  const handleFieldChange = (field: string, value: any) => {
    setFrameData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  if (variant === 'preview') {
    return (
      <Card className={cn('max-w-md', className)}>
        <CardHeader>
          <CardTitle className="text-white">Frame Preview</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {/* Frame Preview */}
          <div className="bg-white/5 border border-white/20 rounded-lg p-4 space-y-3">
            <h3 className="text-white font-semibold">{frameData.title}</h3>
            <p className="text-white/70 text-sm">{frameData.description}</p>
            {frameData.image && (
              <div className="w-full h-32 bg-white/5 border border-white/20 rounded overflow-hidden">
                <img
                  src={frameData.image}
                  alt="Frame"
                  className="w-full h-full object-cover"
                />
              </div>
            )}
            <Button variant="gradient" className="w-full" disabled={!frameData.enabled}>
              {frameData.buttonText}
            </Button>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className={cn('max-w-md', className)}>
      <CardHeader>
        <CardTitle className="text-white">Configure Frame</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <DataFieldInput
          variant="text"
          label="Frame Title"
          value={frameData.title}
          onChange={(value) => handleFieldChange('title', value)}
          placeholder="Enter frame title"
        />
        
        <DataFieldInput
          variant="text"
          label="Description"
          value={frameData.description}
          onChange={(value) => handleFieldChange('description', value)}
          placeholder="Enter frame description"
        />
        
        <DataFieldInput
          variant="image"
          label="Frame Image"
          value={frameData.image}
          onChange={(value) => handleFieldChange('image', value)}
          placeholder="https://example.com/image.png"
        />
        
        <DataFieldInput
          variant="text"
          label="Button Text"
          value={frameData.buttonText}
          onChange={(value) => handleFieldChange('buttonText', value)}
          placeholder="Enter button text"
        />
        
        <DataFieldInput
          variant="boolean"
          label="Frame Enabled"
          value={frameData.enabled}
          onChange={(value) => handleFieldChange('enabled', value)}
        />

        <div className="pt-4 space-y-2">
          <Button variant="gradient" className="w-full">
            Save Configuration
          </Button>
          <Button variant="secondary" className="w-full">
            Deploy Frame
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
