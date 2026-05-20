'use client';

import * as React from 'react';
import { Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { FileDropzone } from '@/components/upload/file-dropzone';
import { FilePreview } from '@/components/upload/file-preview';
import { ProcessingState } from '@/components/upload/processing-state';
import { DownloadSection } from '@/components/upload/download-section';
import { useFileProcessor } from '@/components/upload/use-file-processor';
import { OptionsPanel, type OptionsState } from './options-panel';
import type { ToolConfig } from '@/lib/types';

interface GenericProcessorProps { tool: ToolConfig; }

export function GenericProcessor({ tool }: GenericProcessorProps) {
  const [options, setOptions] = React.useState<OptionsState>(() => ({ ...(tool.defaults ?? {}) }));
  const { files, setFiles, removeAt, status, progress, results, error, submit, reset } = useFileProcessor({
    processor: tool.processor,
    defaults: { ...tool.defaults, ...options },
    successMessage: 'Your file is ready to download.'
  });

  const onFiles = (incoming: File[]) => {
    setFiles((prev) => (tool.multiple ? [...prev, ...incoming] : incoming));
  };

  const handleSubmit = () => submit(options);

  return (
    <div className="space-y-5">
      {status === 'idle' && files.length === 0 && (
        <FileDropzone
          accept={tool.accept}
          multiple={tool.multiple}
          maxBytes={tool.maxBytes ?? 50 * 1024 * 1024}
          onFiles={onFiles}
          title={`Drop ${tool.multiple ? 'files' : 'a file'} here`}
          subtitle={`or click to browse — ${tool.accept ?? 'any file'}`}
        />
      )}

      {files.length > 0 && status !== 'done' && (
        <FilePreview files={files} onRemove={removeAt} onClear={() => setFiles([])} />
      )}

      {files.length > 0 && (status === 'idle' || status === 'error') && (
        <>
          <OptionsPanel tool={tool} values={options} onChange={setOptions} />

          {tool.multiple && (
            <FileDropzone
              accept={tool.accept}
              multiple
              maxBytes={tool.maxBytes ?? 50 * 1024 * 1024}
              onFiles={onFiles}
              title="Add more files"
              subtitle="Drag more files to add them"
              className="opacity-90"
            />
          )}

          <Button variant="gradient" size="xl" onClick={handleSubmit} className="w-full">
            <Sparkles className="h-5 w-5" />
            {tool.title}
          </Button>

          {error && (
            <p className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </p>
          )}
        </>
      )}

      {(status === 'uploading' || status === 'processing') && (
        <ProcessingState progress={progress} label={`Running ${tool.title.toLowerCase()}…`} />
      )}

      {status === 'done' && results.length > 0 && (
        <DownloadSection items={results} onReset={reset} />
      )}
    </div>
  );
}
