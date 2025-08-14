import React, { useState, useRef, useCallback, useEffect } from 'react';
import { Upload, X, Download, FileText, Sun, Moon, Loader2, Eye, ChevronLeft, ChevronRight, GripVertical, Plus, ZoomIn, ZoomOut, Trash2, CheckCircle, AlertCircle } from 'lucide-react';

// File Card Component
const FileCard = ({ file, index, onRemove, onPreview, onDragStart, onDragEnd, onDragOver, isDragging, uploadProgress, isDarkMode }) => {
  return (
    <div
      draggable
      onDragStart={(e) => onDragStart(e, index)}
      onDragEnd={onDragEnd}
      onDragOver={(e) => onDragOver(e, index)}
      className={`group flex flex-col md:flex-row items-center gap-4 p-6 rounded-2xl shadow-lg cursor-move transition-all duration-300 transform hover:scale-[1.02] backdrop-blur-sm ${
        isDarkMode ? 'bg-gray-800/70 hover:bg-gray-700/70' : 'bg-white/80 hover:bg-white/90'
      } ${isDragging ? 'opacity-50 scale-95 rotate-2' : 'hover:shadow-xl hover:-translate-y-1'}`}
    >
      <div className="flex items-center space-x-4 flex-1">
        <div className="flex items-center space-x-3">
          <GripVertical size={20} className="text-gray-400 group-hover:text-blue-500 transition-colors duration-200" />
          <div className="text-sm font-bold text-white bg-gradient-to-r from-blue-500 to-purple-500 px-3 py-1 rounded-full shadow-md">
            {index + 1}
          </div>
        </div>
        
        {/* Enhanced Preview with Loading State */}
        <div className="relative flex-shrink-0">
          {uploadProgress !== undefined ? (
            <div className="w-16 h-20 bg-gradient-to-br from-blue-100 to-purple-100 dark:from-gray-700 dark:to-gray-600 rounded-xl flex flex-col items-center justify-center shadow-inner">
              <div className="relative">
                <Loader2 size={20} className="animate-spin text-blue-500" />
                <div className="absolute inset-0 animate-pulse">
                  <div className="w-5 h-5 bg-blue-300 rounded-full opacity-25"></div>
                </div>
              </div>
              <div className="mt-2 text-xs font-semibold text-gray-600 dark:text-gray-400">
                {uploadProgress}%
              </div>
              <div className="w-10 bg-gray-200 dark:bg-gray-600 rounded-full h-1 mt-1 overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 rounded-full"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          ) : file.preview ? (
            <div className="relative group/preview cursor-pointer" onClick={() => onPreview(file)}>
              <div className="w-16 h-20 rounded-xl overflow-hidden shadow-lg ring-2 ring-gray-200 dark:ring-gray-600 group-hover/preview:ring-blue-400 transition-all duration-300">
                <img
                  src={file.preview}
                  alt="PDF Preview"
                  className="w-full h-full object-cover transition-transform duration-300 group-hover/preview:scale-110"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/preview:opacity-100 transition-all duration-300 rounded-xl flex items-end justify-center pb-2">
                <Eye size={14} className="text-white drop-shadow-lg" />
              </div>
              <div className="absolute -top-1 -right-1 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shadow-lg">
                <CheckCircle size={12} className="text-white" />
              </div>
            </div>
          ) : (
            <div className={`w-16 h-20 flex items-center justify-center rounded-xl border-2 border-dashed transition-colors duration-300 ${
              isDarkMode 
                ? 'bg-gray-700/50 border-gray-500 hover:border-gray-400' 
                : 'bg-gray-50 border-gray-300 hover:border-gray-400'
            }`}>
              <FileText size={24} className="text-gray-400" />
            </div>
          )}
        </div>

        {/* Enhanced File Info */}
        <div className="flex-1 min-w-0 text-center md:text-left">
          <h3 className="font-bold text-lg truncate mb-2 group-hover:text-blue-600 transition-colors duration-200" title={file.name}>
            {file.name}
          </h3>
          <div className="flex flex-wrap justify-center md:justify-start gap-2 text-sm">
            <span className="bg-gradient-to-r from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 text-blue-800 dark:text-blue-200 px-3 py-1 rounded-full font-medium shadow-sm">
              📄 {file.size ? (file.size / 1024 / 1024).toFixed(2) : '0'} MB
            </span>
            <span className="bg-gradient-to-r from-green-100 to-green-200 dark:from-green-900 dark:to-green-800 text-green-800 dark:text-green-200 px-3 py-1 rounded-full font-medium shadow-sm">
              📊 {file.pageCount || 0} pages
            </span>
          </div>
        </div>
      </div>

      {/* Enhanced Action Buttons */}
      <div className="flex items-center space-x-2">
        <button
          onClick={() => onPreview(file)}
          className="group/btn relative p-3 rounded-xl bg-blue-500/10 text-blue-600 hover:bg-blue-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
          title="Preview PDF"
        >
          <Eye size={18} />
          <div className="absolute inset-0 rounded-xl bg-blue-400 opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300"></div>
        </button>
        <button
          onClick={() => onRemove(file.id)}
          className="group/btn relative p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
          title="Remove PDF"
        >
          <X size={18} />
          <div className="absolute inset-0 rounded-xl bg-red-400 opacity-0 group-hover/btn:opacity-20 transition-opacity duration-300"></div>
        </button>
      </div>
    </div>
  );
};

// Upload Progress Component
const UploadProgress = ({ progress, fileName }) => (
  <div className="fixed bottom-4 right-4 bg-white dark:bg-gray-800 rounded-xl shadow-2xl p-4 min-w-[300px] border border-gray-200 dark:border-gray-700 z-50">
    <div className="flex items-center space-x-3">
      <div className="relative">
        <Loader2 size={20} className="animate-spin text-blue-500" />
        <div className="absolute inset-0 animate-pulse">
          <div className="w-5 h-5 bg-blue-300 rounded-full opacity-25"></div>
        </div>
      </div>
      <div className="flex-1">
        <p className="font-medium text-sm truncate">{fileName}</p>
        <div className="flex items-center space-x-2 mt-1">
          <div className="flex-1 bg-gray-200 dark:bg-gray-600 rounded-full h-2 overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-purple-500 transition-all duration-300 rounded-full"
              style={{ width: `${progress}%` }}
            />
          </div>
          <span className="text-xs font-bold text-gray-600 dark:text-gray-400">{progress}%</span>
        </div>
      </div>
    </div>
  </div>
);

// Preview Modal Component
const PreviewModal = ({ file, onClose, isDarkMode }) => {
  const [previewPage, setPreviewPage] = useState(1);
  const [previewZoom, setPreviewZoom] = useState(1);

  const zoomIn = () => setPreviewZoom(prev => Math.min(prev + 0.25, 3));
  const zoomOut = () => setPreviewZoom(prev => Math.max(prev - 0.25, 0.5));

  if (!file) return null;

  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className={`max-w-6xl w-full max-h-[95vh] rounded-3xl overflow-hidden shadow-2xl transform transition-all duration-500 scale-100 ${
        isDarkMode ? 'bg-gray-900 border border-gray-700' : 'bg-white border border-gray-200'
      }`}>
        {/* Modal Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-200 dark:border-gray-700 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-800 dark:to-gray-800">
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-xl truncate flex items-center space-x-2" title={file.name}>
              <FileText size={24} className="text-blue-500 flex-shrink-0" />
              <span>{file.name}</span>
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 flex items-center space-x-4">
              <span>📄 {(file.size / 1024 / 1024).toFixed(2)} MB</span>
              <span>📊 {file.pageCount} pages</span>
            </p>
          </div>
          
          {/* Enhanced Preview Controls */}
          <div className="flex items-center space-x-3 ml-4">
            <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 rounded-xl p-1 shadow-inner">
              <button
                onClick={zoomOut}
                disabled={previewZoom <= 0.5}
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
                title="Zoom Out"
              >
                <ZoomOut size={16} />
              </button>
              <span className="text-sm font-bold px-3 py-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                {Math.round(previewZoom * 100)}%
              </span>
              <button
                onClick={zoomIn}
                disabled={previewZoom >= 3}
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
                title="Zoom In"
              >
                <ZoomIn size={16} />
              </button>
            </div>
            
            <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-700 rounded-xl p-1 shadow-inner">
              <button
                onClick={() => setPreviewPage(Math.max(1, previewPage - 1))}
                disabled={previewPage <= 1}
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
                title="Previous Page"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="text-sm font-bold px-4 py-1 bg-white dark:bg-gray-800 rounded-lg shadow-sm">
                {previewPage} / {file.pageCount}
              </span>
              <button
                onClick={() => setPreviewPage(Math.min(file.pageCount, previewPage + 1))}
                disabled={previewPage >= file.pageCount}
                className="p-2 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
                title="Next Page"
              >
                <ChevronRight size={16} />
              </button>
            </div>
            
            <button
              onClick={onClose}
              className="p-3 rounded-xl bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              title="Close Preview"
            >
              <X size={20} />
            </button>
          </div>
        </div>
        
        {/* Modal Content */}
        <div className="p-6 max-h-[75vh] overflow-auto flex justify-center bg-gradient-to-br from-gray-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
          {file.preview && (
            <div className="relative">
              <img
                src={file.preview}
                alt="PDF Preview"
                className="max-w-full h-auto transition-all duration-300 shadow-2xl rounded-xl border border-gray-200 dark:border-gray-700"
                style={{ 
                  transform: `scale(${previewZoom})`,
                  transformOrigin: 'center'
                }}
              />
              <div className="absolute inset-0 rounded-xl bg-gradient-to-t from-black/10 via-transparent to-black/5 pointer-events-none"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

// Main Component
const PDFMergerInterface = () => {
  const [files, setFiles] = useState([]);
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState({});
  const [mergeProgress, setMergeProgress] = useState(0);
  const [draggedIndex, setDraggedIndex] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);
  const [isDragOver, setIsDragOver] = useState(false);
  const [error, setError] = useState(null);
  const fileInputRef = useRef(null);

  // Load saved data on mount
  useEffect(() => {
    const savedTheme = JSON.parse(localStorage.getItem('pdf-merger-theme') || 'false');
    setIsDarkMode(savedTheme);
    
    // Note: Can't restore actual files due to browser security, but we could show a restore UI
    const savedFileCount = JSON.parse(localStorage.getItem('pdf-merger-file-count') || '0');
    if (savedFileCount > 0) {
      console.log(`Previous session had ${savedFileCount} files - please re-upload to continue`);
    }
  }, []);

  // Save theme and file metadata
  useEffect(() => {
    localStorage.setItem('pdf-merger-theme', JSON.stringify(isDarkMode));
    document.documentElement.classList.toggle('dark', isDarkMode);
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('pdf-merger-file-count', JSON.stringify(files.length));
    if (files.length > 0) {
      const metadata = files.map(f => ({
        name: f.name,
        size: f.size,
        pageCount: f.pageCount,
        timestamp: Date.now()
      }));
      localStorage.setItem('pdf-merger-files-metadata', JSON.stringify(metadata));
    }
  }, [files]);

  // Enhanced PDF.js loading
  const loadPDFJS = useCallback(async () => {
    if (window.pdfjsLib) return window.pdfjsLib;
    
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js';
    document.head.appendChild(script);
    
    return new Promise((resolve, reject) => {
      script.onload = () => {
        window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
        resolve(window.pdfjsLib);
      };
      script.onerror = () => reject(new Error('Failed to load PDF.js'));
    });
  }, []);

  // Enhanced preview generation with better error handling
  const generatePreview = async (file, fileId) => {
    try {
      setUploadProgress(prev => ({ ...prev, [fileId]: 10 }));
      
      const pdfjsLib = await loadPDFJS();
      setUploadProgress(prev => ({ ...prev, [fileId]: 30 }));
      
      const arrayBuffer = await file.arrayBuffer();
      setUploadProgress(prev => ({ ...prev, [fileId]: 50 }));
      
      const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;
      setUploadProgress(prev => ({ ...prev, [fileId]: 70 }));
      
      const page = await pdf.getPage(1);
      const canvas = document.createElement('canvas');
      const context = canvas.getContext('2d');
      const viewport = page.getViewport({ scale: 0.75 });
      
      canvas.height = viewport.height;
      canvas.width = viewport.width;
      
      await page.render({ canvasContext: context, viewport }).promise;
      setUploadProgress(prev => ({ ...prev, [fileId]: 100 }));
      
      // Clean up progress after success animation
      setTimeout(() => {
        setUploadProgress(prev => {
          const newProgress = { ...prev };
          delete newProgress[fileId];
          return newProgress;
        });
      }, 1500);
      
      return {
        preview: canvas.toDataURL('image/jpeg', 0.8),
        pageCount: pdf.numPages
      };
    } catch (error) {
      console.error('Error generating preview:', error);
      setError(`Failed to process ${file.name}: ${error.message}`);
      setUploadProgress(prev => {
        const newProgress = { ...prev };
        delete newProgress[fileId];
        return newProgress;
      });
      return { preview: null, pageCount: 0 };
    }
  };

  // Enhanced file upload with validation
  const handleFileUpload = async (uploadedFiles) => {
    const validFiles = uploadedFiles.filter(file => {
      if (file.type !== 'application/pdf') {
        setError(`${file.name} is not a PDF file`);
        return false;
      }
      if (file.size > 50 * 1024 * 1024) { // 50MB limit
        setError(`${file.name} is too large (max 50MB)`);
        return false;
      }
      return true;
    });

    if (validFiles.length === 0) return;

    setError(null);
    const newFiles = [];
    
    for (const file of validFiles) {
      const fileId = Date.now() + Math.random();
      setUploadProgress(prev => ({ ...prev, [fileId]: 0 }));
      
      try {
        const { preview, pageCount } = await generatePreview(file, fileId);
        newFiles.push({
          id: fileId,
          file,
          name: file.name,
          size: file.size,
          pageCount,
          preview,
          uploadedAt: new Date().toISOString()
        });
      } catch (error) {
        console.error(`Failed to process ${file.name}:`, error);
      }
    }
    
    setFiles(prev => [...prev, ...newFiles]);
  };

  // Enhanced drag and drop handlers
  const handleDrop = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(false);
    const droppedFiles = Array.from(e.dataTransfer.files);
    handleFileUpload(droppedFiles);
  }, []);

  const handleDragOver = useCallback((e) => {
    e.preventDefault();
    setIsDragOver(true);
  }, []);

  const handleDragLeave = useCallback((e) => {
    e.preventDefault();
    if (!e.currentTarget.contains(e.relatedTarget)) {
      setIsDragOver(false);
    }
  }, []);

  // File management functions
  const removeFile = (id) => {
    setFiles(prev => prev.filter(file => file.id !== id));
    setError(null);
  };

  const clearAllFiles = () => {
    setFiles([]);
    setError(null);
    localStorage.removeItem('pdf-merger-files-metadata');
    localStorage.setItem('pdf-merger-file-count', '0');
  };

  // Enhanced drag and drop reordering
  const handleDragStart = (e, index) => {
    setDraggedIndex(index);
    e.dataTransfer.effectAllowed = 'move';
    e.currentTarget.style.opacity = '0.5';
  };

  const handleDragEnd = (e) => {
    setDraggedIndex(null);
    e.currentTarget.style.opacity = '1';
  };

  const handleDragOverItem = (e, index) => {
    e.preventDefault();
    if (draggedIndex !== null && draggedIndex !== index) {
      const newFiles = [...files];
      const draggedItem = newFiles[draggedIndex];
      newFiles.splice(draggedIndex, 1);
      newFiles.splice(index, 0, draggedItem);
      setFiles(newFiles);
      setDraggedIndex(index);
    }
  };

  // Enhanced PDF merging with detailed progress
  const mergePDFs = async () => {
    if (files.length < 2) return;
    
    setIsLoading(true);
    setMergeProgress(0);
    setError(null);
    
    try {
      // Load PDF-lib
      const script = document.createElement('script');
      script.src = 'https://cdnjs.cloudflare.com/ajax/libs/pdf-lib/1.17.1/pdf-lib.min.js';
      document.head.appendChild(script);
      
      await new Promise((resolve, reject) => {
        script.onload = resolve;
        script.onerror = () => reject(new Error('Failed to load PDF-lib'));
      });
      
      setMergeProgress(15);
      
      const { PDFDocument } = window.PDFLib;
      const mergedPdf = await PDFDocument.create();
      setMergeProgress(25);
      
      // Process each file with detailed progress
      for (let i = 0; i < files.length; i++) {
        const fileData = files[i];
        const arrayBuffer = await fileData.file.arrayBuffer();
        const pdf = await PDFDocument.load(arrayBuffer);
        const pages = await mergedPdf.copyPages(pdf, pdf.getPageIndices());
        pages.forEach((page) => mergedPdf.addPage(page));
        
        // Update progress based on file processing
        const progress = 25 + ((i + 1) / files.length) * 60;
        setMergeProgress(progress);
      }
      
      setMergeProgress(90);
      const pdfBytes = await mergedPdf.save();
      setMergeProgress(95);
      
      // Create and download the merged PDF
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });
      const url = URL.createObjectURL(blob);
      
      const timestamp = new Date().toISOString().split('T')[0];
      const fileName = `merged-pdf-${timestamp}-${files.length}files.pdf`;
      
      const a = document.createElement('a');
      a.href = url;
      a.download = fileName;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
      
      setMergeProgress(100);
      
      // Success animation and reset
      setTimeout(() => {
        setMergeProgress(0);
      }, 3000);
      
    } catch (error) {
      console.error('Error merging PDFs:', error);
      setError(`Failed to merge PDFs: ${error.message}`);
      setMergeProgress(0);
    } finally {
      setIsLoading(false);
    }
  };

  // Utility functions
  const formatFileSize = (bytes) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const totalPages = files.reduce((sum, file) => sum + (file.pageCount || 0), 0);
  const totalSize = files.reduce((sum, file) => sum + (file.size || 0), 0);

  return (
    <div className={`min-h-screen transition-all duration-700 ${
      isDarkMode 
        ? 'bg-gradient-to-br from-gray-900 via-gray-800 to-indigo-900 text-white' 
        : 'bg-gradient-to-br from-blue-50 via-white to-purple-50 text-gray-900'
    }`}>
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Enhanced Header */}
        <div className="flex flex-col lg:flex-row justify-between items-center mb-12 space-y-6 lg:space-y-0">
          <div className="text-center lg:text-left">
            <h1 className="text-5xl lg:text-6xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 tracking-tight">
              PDF Merger Pro
            </h1>
            <p className="text-xl text-gray-600 dark:text-gray-300 font-medium">
              Merge, organize, and download your PDFs with ease
            </p>
            <div className="flex items-center justify-center lg:justify-start space-x-4 mt-4">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <CheckCircle size={16} className="text-green-500" />
                <span>100% Browser-based</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <CheckCircle size={16} className="text-green-500" />
                <span>No Upload Limits</span>
              </div>
            </div>
          </div>
          
          <div className="flex items-center space-x-4">
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`group relative p-4 rounded-2xl transition-all duration-300 transform hover:scale-105 ${
                isDarkMode 
                  ? 'bg-gradient-to-r from-gray-800 to-gray-700 hover:from-gray-700 hover:to-gray-600 shadow-xl' 
                  : 'bg-gradient-to-r from-white to-gray-50 hover:from-gray-50 hover:to-white shadow-xl hover:shadow-2xl'
              }`}
            >
              <div className="relative">
                {isDarkMode ? (
                  <Sun size={24} className="text-yellow-400 transition-transform duration-300 group-hover:rotate-180" />
                ) : (
                  <Moon size={24} className="text-gray-600 transition-transform duration-300 group-hover:rotate-12" />
                )}
              </div>
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-400/20 to-orange-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            {files.length > 0 && (
              <button
                onClick={clearAllFiles}
                className="group relative p-4 rounded-2xl bg-gradient-to-r from-red-500 to-pink-500 hover:from-red-600 hover:to-pink-600 text-white transition-all duration-300 transform hover:scale-105 shadow-xl hover:shadow-2xl"
                title="Clear All Files"
              >
                <Trash2 size={24} className="transition-transform duration-300 group-hover:rotate-12" />
                <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            )}
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-8 p-4 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-2xl flex items-center space-x-3 animate-pulse">
            <AlertCircle size={20} className="text-red-500 flex-shrink-0" />
            <p className="text-red-700 dark:text-red-300 font-medium">{error}</p>
            <button
              onClick={() => setError(null)}
              className="ml-auto p-1 rounded-lg hover:bg-red-100 dark:hover:bg-red-800 transition-colors"
            >
              <X size={16} className="text-red-500" />
            </button>
          </div>
        )}

        {/* Enhanced Upload Area */}
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          className={`relative border-2 border-dashed rounded-3xl p-16 text-center mb-12 transition-all duration-500 transform ${
            isDragOver 
              ? 'border-blue-400 bg-blue-50 dark:bg-blue-900/20 scale-105 rotate-1' 
              : isDarkMode 
                ? 'border-gray-600 bg-gray-800/30 hover:border-gray-500 backdrop-blur-sm hover:bg-gray-800/50' 
                : 'border-gray-300 bg-white/60 hover:border-gray-400 backdrop-blur-sm hover:bg-white/80'
          } shadow-2xl hover:shadow-3xl`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-blue-600/5 via-purple-600/5 to-pink-600/5 rounded-3xl"></div>
          
          <div className="relative z-10">
            <div className={`mx-auto mb-8 w-20 h-20 rounded-full flex items-center justify-center transition-all duration-500 ${
              isDragOver 
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white scale-110' 
                : 'bg-gradient-to-r from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 hover:from-blue-100 hover:to-purple-100 dark:hover:from-gray-600 dark:hover:to-gray-500'
            }`}>
              <Upload size={40} className={`transition-all duration-300 ${
                isDragOver ? 'text-white animate-bounce' : 'text-gray-400 hover:text-blue-500'
              }`} />
            </div>
            
            <h3 className="text-2xl font-bold mb-3 bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
              Drop your PDF files here
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-8 text-lg">
              or click to browse and select multiple files
            </p>
            
            <button
              onClick={() => fileInputRef.current?.click()}
              className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 hover:from-blue-700 hover:via-purple-700 hover:to-pink-700 text-white px-12 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl font-bold text-lg"
            >
              <Plus size={24} className="transition-transform duration-300 group-hover:rotate-180" />
              <span>Choose PDF Files</span>
              <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </button>
            
            <div className="mt-6 text-sm text-gray-400 dark:text-gray-500">
              Supports multiple PDFs • Max 50MB per file • 100% secure
            </div>
            
            <input
              ref={fileInputRef}
              type="file"
              multiple
              accept=".pdf"
              onChange={(e) => handleFileUpload(Array.from(e.target.files))}
              className="hidden"
            />
          </div>
        </div>

        {/* Enhanced Stats Panel */}
        {files.length > 0 && (
          <div className={`rounded-3xl p-8 mb-12 shadow-2xl backdrop-blur-sm transition-all duration-500 ${
            isDarkMode ? 'bg-gray-800/60 border border-gray-700' : 'bg-white/70 border border-gray-200'
          }`}>
            <div className="flex flex-col xl:flex-row justify-between items-center space-y-8 xl:space-y-0">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center xl:text-left">
                <div className="group space-y-2 p-6 rounded-2xl bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-800/30 transition-all duration-300 hover:scale-105">
                  <div className="text-4xl font-black text-blue-600 group-hover:text-blue-700 transition-colors">
                    {files.length}
                  </div>
                  <div className="text-sm text-blue-700 dark:text-blue-300 font-semibold uppercase tracking-wide">
                    PDF Files
                  </div>
                </div>
                <div className="group space-y-2 p-6 rounded-2xl bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-800/30 transition-all duration-300 hover:scale-105">
                  <div className="text-4xl font-black text-green-600 group-hover:text-green-700 transition-colors">
                    {totalPages}
                  </div>
                  <div className="text-sm text-green-700 dark:text-green-300 font-semibold uppercase tracking-wide">
                    Total Pages
                  </div>
                </div>
                <div className="group space-y-2 p-6 rounded-2xl bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/30 dark:to-purple-800/30 transition-all duration-300 hover:scale-105">
                  <div className="text-4xl font-black text-purple-600 group-hover:text-purple-700 transition-colors">
                    {formatFileSize(totalSize)}
                  </div>
                  <div className="text-sm text-purple-700 dark:text-purple-300 font-semibold uppercase tracking-wide">
                    Combined Size
                  </div>
                </div>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={mergePDFs}
                  disabled={files.length < 2 || isLoading}
                  className="group relative inline-flex items-center space-x-3 bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-700 hover:via-emerald-700 hover:to-teal-700 disabled:from-gray-400 disabled:via-gray-500 disabled:to-gray-600 text-white px-10 py-4 rounded-2xl transition-all duration-300 transform hover:scale-105 disabled:scale-100 shadow-2xl disabled:shadow-lg font-bold text-lg disabled:cursor-not-allowed"
                >
                  {isLoading ? (
                    <>
                      <div className="relative">
                        <Loader2 size={24} className="animate-spin" />
                        <div className="absolute inset-0 animate-pulse">
                          <div className="w-6 h-6 bg-white rounded-full opacity-25"></div>
                        </div>
                      </div>
                      <span>Merging... {Math.round(mergeProgress)}%</span>
                    </>
                  ) : (
                    <>
                      <Download size={24} className="transition-transform duration-300 group-hover:translate-y-1" />
                      <span>Merge & Download</span>
                    </>
                  )}
                  <div className="absolute inset-0 rounded-2xl bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </button>
              </div>
            </div>
            
            {/* Enhanced Progress Bar */}
            {isLoading && mergeProgress > 0 && (
              <div className="mt-8">
                <div className="flex justify-between items-center mb-4">
                  <span className="text-lg font-semibold text-gray-700 dark:text-gray-300">
                    Merging Progress
                  </span>
                  <span className="text-2xl font-bold text-green-600">
                    {Math.round(mergeProgress)}%
                  </span>
                </div>
                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-4 overflow-hidden shadow-inner">
                  <div 
                    className="h-full bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 transition-all duration-500 rounded-full relative"
                    style={{ width: `${mergeProgress}%` }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent rounded-full animate-pulse"></div>
                  </div>
                </div>
                <div className="mt-2 text-sm text-gray-500 dark:text-gray-400 text-center">
                  {mergeProgress < 25 ? 'Initializing...' :
                   mergeProgress < 85 ? 'Processing files...' :
                   mergeProgress < 95 ? 'Finalizing...' : 'Complete!'}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Enhanced File List */}
        {files.length > 0 && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold bg-gradient-to-r from-gray-700 to-gray-900 dark:from-gray-200 dark:to-gray-400 bg-clip-text text-transparent">
                Your Files ({files.length})
              </h2>
              <div className="text-sm text-gray-500 dark:text-gray-400 bg-gray-100 dark:bg-gray-800 px-4 py-2 rounded-full">
                Drag to reorder
              </div>
            </div>
            
            <div className="space-y-4">
              {files.map((file, index) => (
                <FileCard
                  key={file.id}
                  file={file}
                  index={index}
                  onRemove={removeFile}
                  onPreview={setPreviewFile}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  onDragOver={handleDragOverItem}
                  isDragging={draggedIndex === index}
                  uploadProgress={uploadProgress[file.id]}
                  isDarkMode={isDarkMode}
                />
              ))}
            </div>
          </div>
        )}

        {/* Enhanced Empty State */}
        {files.length === 0 && (
          <div className="text-center py-20">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-gray-100 to-gray-200 dark:from-gray-700 dark:to-gray-600 rounded-full flex items-center justify-center mb-8 shadow-inner">
              <FileText size={48} className="text-gray-400 dark:text-gray-500" />
            </div>
            <h3 className="text-3xl font-bold mb-4 text-gray-600 dark:text-gray-400">
              No PDFs uploaded yet
            </h3>
            <p className="text-gray-500 dark:text-gray-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Upload your first PDF file to get started. You can add multiple files, 
              preview them, reorder by dragging, and merge them into a single document.
            </p>
            <div className="flex flex-wrap justify-center gap-6 mt-8 text-sm text-gray-400">
              <div className="flex items-center space-x-2">
                <Upload size={16} />
                <span>Drag & Drop</span>
              </div>
              <div className="flex items-center space-x-2">
                <Eye size={16} />
                <span>Preview</span>
              </div>
              <div className="flex items-center space-x-2">
                <GripVertical size={16} />
                <span>Reorder</span>
              </div>
              <div className="flex items-center space-x-2">
                <Download size={16} />
                <span>Merge</span>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Upload Progress Notifications */}
      {Object.entries(uploadProgress).map(([fileId, progress]) => {
        const file = files.find(f => f.id.toString() === fileId);
        return file ? (
          <UploadProgress
            key={fileId}
            progress={progress}
            fileName={file.name}
          />
        ) : null;
      })}

      {/* Preview Modal */}
      <PreviewModal
        file={previewFile}
        onClose={() => setPreviewFile(null)}
        isDarkMode={isDarkMode}
      />
    </div>
  );
};

export default PDFMergerInterface;