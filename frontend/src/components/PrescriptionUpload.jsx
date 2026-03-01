import React, { useState } from 'react';
import { Upload, X, Check, FileText } from 'lucide-react';

const PrescriptionUpload = ({ onUpload }) => {
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [uploading, setUploading] = useState(false);
    const [done, setDone] = useState(false);

    const handleFileChange = (e) => {
        const selected = e.target.files[0];
        if (selected) {
            setFile(selected);
            const reader = new FileReader();
            reader.onloadend = () => setPreview(reader.result);
            reader.readAsDataURL(selected);
        }
    };

    const handleUpload = () => {
        setUploading(true);
        // Simulate API call
        setTimeout(() => {
            setUploading(false);
            setDone(true);
            if (onUpload) onUpload(file);
        }, 2000);
    };

    return (
        <div className="card max-w-md mx-auto">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-slate-800">Upload Prescription</h2>
                <FileText className="text-medical-600" size={24} />
            </div>

            {!preview ? (
                <label className="border-2 border-dashed border-medical-200 rounded-3xl p-12 flex flex-col items-center justify-center cursor-pointer hover:bg-medical-50 transition-all group">
                    <Upload size={48} className="text-medical-300 mb-4 group-hover:scale-110 transition-transform" />
                    <p className="font-bold text-slate-600">Click to upload or drag & drop</p>
                    <p className="text-xs text-slate-400 mt-2">JPG, PNG or PDF (Max 5MB)</p>
                    <input type="file" className="hidden" accept="image/*,application/pdf" onChange={handleFileChange} />
                </label>
            ) : (
                <div className="space-y-6">
                    <div className="relative rounded-2xl overflow-hidden border border-slate-200 aspect-[4/3] bg-slate-50">
                        {file.type.includes('image') ? (
                            <img src={preview} alt="Prescription" className="w-full h-full object-contain" />
                        ) : (
                            <div className="w-full h-full flex flex-col items-center justify-center text-slate-400">
                                <FileText size={64} />
                                <p className="font-bold mt-4">{file.name}</p>
                            </div>
                        )}
                        <button
                            onClick={() => { setFile(null); setPreview(null); setDone(false); }}
                            className="absolute top-4 right-4 p-2 bg-slate-900/60 text-white rounded-full hover:bg-slate-900 transition-all"
                        >
                            <X size={16} />
                        </button>
                    </div>

                    {!done ? (
                        <button
                            onClick={handleUpload}
                            disabled={uploading}
                            className="w-full py-4 bg-medical-600 text-white rounded-2xl font-black shadow-lg shadow-medical-200 hover:bg-medical-700 transition-all disabled:opacity-50"
                        >
                            {uploading ? 'Processing...' : 'SEND TO PHARMACIST'}
                        </button>
                    ) : (
                        <div className="bg-emerald-50 text-emerald-700 p-4 rounded-2xl flex items-center gap-3 font-bold animate-fade-in">
                            <div className="w-8 h-8 bg-emerald-500 text-white rounded-full flex items-center justify-center shrink-0">
                                <Check size={20} />
                            </div>
                            <p>Prescription uploaded! Our pharmacist will contact you shortly.</p>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};

export default PrescriptionUpload;
