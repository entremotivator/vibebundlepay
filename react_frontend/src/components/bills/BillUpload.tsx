import React, { useState, useCallback } from 'react';
import { Upload, X, FileText, Camera, Mail, Zap, Check, AlertCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BillUploadProps {
  onClose: () => void;
}

export function BillUpload({ onClose }: BillUploadProps) {
  const [dragActive, setDragActive] = useState(false);
  const [uploadMethod, setUploadMethod] = useState<'drag' | 'email' | 'photo'>('drag');
  const [uploading, setUploading] = useState(false);
  const [extractedData, setExtractedData] = useState<any>(null);

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = useCallback(async (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      await processFile(file);
    }
  }, []);

  const processFile = async (file: File) => {
    setUploading(true);
    
    // Simulate AI processing
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // Mock extracted data
    setExtractedData({
      vendor: 'Acme Corporation',
      amount: '$2,450.00',
      dueDate: '2024-01-15',
      invoiceNumber: 'INV-2024-001',
      description: 'Web Development Services - Q1 2024',
      category: 'Professional Services'
    });
    
    setUploading(false);
  };

  const handleFileInput = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      await processFile(e.target.files[0]);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-slate-900">Add New Bill</h2>
              <p className="text-slate-600">Upload or email your invoice for instant processing</p>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-100 transition-colors duration-200"
            >
              <X className="w-6 h-6" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {!extractedData ? (
            <>
              {/* Upload Methods */}
              <div className="grid grid-cols-3 gap-4 mb-6">
                <button
                  onClick={() => setUploadMethod('drag')}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    uploadMethod === 'drag'
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Upload className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                  <p className="font-medium text-sm">Upload</p>
                </button>
                
                <button
                  onClick={() => setUploadMethod('email')}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    uploadMethod === 'email'
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Mail className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                  <p className="font-medium text-sm">Email</p>
                </button>
                
                <button
                  onClick={() => setUploadMethod('photo')}
                  className={`p-4 rounded-xl border-2 transition-all duration-200 ${
                    uploadMethod === 'photo'
                      ? 'border-indigo-500 bg-indigo-50'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <Camera className="w-8 h-8 mx-auto mb-2 text-indigo-600" />
                  <p className="font-medium text-sm">Photo</p>
                </button>
              </div>

              {/* Upload Area */}
              <AnimatePresence mode="wait">
                {uploadMethod === 'drag' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className={`relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200 ${
                      dragActive
                        ? 'border-indigo-500 bg-indigo-50'
                        : 'border-slate-300 hover:border-slate-400'
                    }`}
                    onDragEnter={handleDrag}
                    onDragLeave={handleDrag}
                    onDragOver={handleDrag}
                    onDrop={handleDrop}
                  >
                    {uploading ? (
                      <div className="space-y-4">
                        <div className="w-16 h-16 border-4 border-indigo-200 border-t-indigo-600 rounded-full animate-spin mx-auto"></div>
                        <div>
                          <p className="text-lg font-semibold text-slate-900">Processing Invoice...</p>
                          <p className="text-slate-600">AI is extracting data from your document</p>
                        </div>
                      </div>
                    ) : (
                      <>
                        <div className="w-16 h-16 bg-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
                          <Upload className="w-8 h-8 text-indigo-600" />
                        </div>
                        <h3 className="text-lg font-semibold text-slate-900 mb-2">
                          Drop your invoice here
                        </h3>
                        <p className="text-slate-600 mb-6">
                          Support for PDF, PNG, JPG files up to 10MB
                        </p>
                        <div className="flex items-center justify-center">
                          <input
                            type="file"
                            id="file-upload"
                            className="hidden"
                            onChange={handleFileInput}
                            accept=".pdf,.png,.jpg,.jpeg"
                          />
                          <label
                            htmlFor="file-upload"
                            className="bg-gradient-to-r from-indigo-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 cursor-pointer"
                          >
                            Choose File
                          </label>
                        </div>
                      </>
                    )}
                  </motion.div>
                )}

                {uploadMethod === 'email' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-center p-8 bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl border border-emerald-200"
                  >
                    <Mail className="w-16 h-16 text-emerald-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Email Your Invoices
                    </h3>
                    <p className="text-slate-600 mb-4">
                      Forward invoices to your dedicated email address for instant processing
                    </p>
                    <div className="bg-white p-4 rounded-lg border border-emerald-200">
                      <code className="text-emerald-700 font-mono">bills@bundlpay.yourcompany.com</code>
                    </div>
                  </motion.div>
                )}

                {uploadMethod === 'photo' && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    className="text-center p-8 bg-gradient-to-br from-amber-50 to-orange-50 rounded-xl border border-amber-200"
                  >
                    <Camera className="w-16 h-16 text-amber-600 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">
                      Mobile Capture
                    </h3>
                    <p className="text-slate-600 mb-4">
                      Use our mobile app to snap photos of physical invoices
                    </p>
                    <button className="bg-gradient-to-r from-amber-500 to-orange-600 text-white px-6 py-3 rounded-lg font-medium hover:from-amber-600 hover:to-orange-700 transition-all duration-200">
                      Download Mobile App
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          ) : (
            /* Extracted Data Review */
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-6"
            >
              <div className="flex items-center space-x-3 p-4 bg-emerald-50 rounded-lg border border-emerald-200">
                <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
                  <Check className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="font-semibold text-emerald-900">Invoice Processed Successfully</p>
                  <p className="text-sm text-emerald-700">AI has extracted the following information</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Vendor</label>
                  <input
                    type="text"
                    value={extractedData.vendor}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Amount</label>
                  <input
                    type="text"
                    value={extractedData.amount}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Due Date</label>
                  <input
                    type="date"
                    value={extractedData.dueDate}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Invoice Number</label>
                  <input
                    type="text"
                    value={extractedData.invoiceNumber}
                    className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-2">Description</label>
                <textarea
                  value={extractedData.description}
                  rows={3}
                  className="w-full p-3 border border-slate-200 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
                />
              </div>

              <div className="flex space-x-4">
                <button
                  onClick={onClose}
                  className="flex-1 bg-gradient-to-r from-indigo-500 to-purple-600 text-white py-3 rounded-lg font-medium hover:from-indigo-600 hover:to-purple-700 transition-all duration-200 flex items-center justify-center space-x-2"
                >
                  <Zap className="w-5 h-5" />
                  <span>Process Payment (45s)</span>
                </button>
                <button className="px-6 py-3 border border-slate-200 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors duration-200">
                  Save Draft
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}