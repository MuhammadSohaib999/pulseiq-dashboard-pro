import React, { useCallback } from 'react';
import { useDashboard } from '../../context/DashboardContext';
import Papa from 'papaparse';
import { Upload, FileJson, FileText, CheckCircle2, Trash2 } from 'lucide-react';
import { cn } from '../../lib/utils';
import { motion, AnimatePresence } from 'framer-motion';

export function DataImport({ type, label }) {
  const { uploadData, clearData, ...context } = useDashboard();
  const data = context[`${type === 'sales' ? 'sales' : type}Data`] || [];
  const [status, setStatus] = React.useState('idle');
  const [isDragging, setIsDragging] = React.useState(false);

  const processFile = (file) => {
    if (!file) return;
    setStatus('parsing');
    if (file.type === 'application/json') {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const json = JSON.parse(e.target.result);
          uploadData(type, Array.isArray(json) ? json : [json]);
          setStatus('success');
          setTimeout(() => setStatus('idle'), 2000);
        } catch (err) {
          console.error('Failed to parse JSON:', err);
          setStatus('idle');
        }
      };
      reader.readAsText(file);
    } else {
      Papa.parse(file, {
        header: true,
        dynamicTyping: true,
        complete: (results) => {
          uploadData(type, results.data);
          setStatus('success');
          setTimeout(() => setStatus('idle'), 2000);
        },
        error: (err) => {
          console.error('Failed to parse CSV:', err);
          setStatus('idle');
        }
      });
    }
  };

  const handleDrop = (e) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files[0];
    processFile(file);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  return (
    <div className="flex flex-col gap-4">
      <motion.div 
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        className="relative"
      >
        <label className={cn(
          "flex flex-col items-center justify-center w-full h-32 border-[0.5px] border-dashed rounded-[12px] cursor-pointer transition-all duration-150 animate-very-fast",
          status === 'success' ? "border-success bg-success/5" : "border-border hover:bg-surface",
          isDragging && "border-accent bg-accent/5 scale-[1.02]"
        )}>
          <div className="flex flex-col items-center justify-center pt-5 pb-6">
            {status === 'idle' && (
              <>
                <Upload className={cn("w-8 h-8 mb-3 transition-colors", isDragging ? "text-accent" : "text-textSecondary")} strokeWidth={1.5} />
                <p className="mb-2 text-sm text-textSecondary font-medium">
                  <span className="text-accent">Click to upload</span> or drag and drop
                </p>
                <p className="text-xs text-textSecondary/60">{label} (CSV or JSON)</p>
              </>
            )}
            {status === 'parsing' && (
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 border-2 border-accent border-t-transparent rounded-full animate-spin" />
                <p className="text-sm font-medium">Parsing data...</p>
              </div>
            )}
            {status === 'success' && (
              <div className="flex flex-col items-center animate-fast scale-in">
                <CheckCircle2 className="w-8 h-8 mb-2 text-success" strokeWidth={1.5} />
                <p className="text-sm font-medium text-success">Data Imported Successfully!</p>
              </div>
            )}
          </div>
          <input 
            type="file" 
            className="hidden" 
            accept=".csv,.json" 
            onChange={(e) => processFile(e.target.files[0])}
            disabled={status === 'parsing'}
          />
        </label>
      </motion.div>

      <AnimatePresence>
        {data.length > 0 && (
          <motion.button
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            onClick={() => clearData(type)}
            className="flex items-center justify-center gap-2 text-xs font-medium text-danger hover:bg-danger/10 py-2 rounded-md transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
            Remove Data
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}
