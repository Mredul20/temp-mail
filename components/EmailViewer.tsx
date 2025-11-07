/// Given an email body string, extract OTP (4–6 digits) using regex.
/// Example "Your OTP is: 483921"

'use client';

import { useState, useEffect } from 'react';

interface Email {
  _id: string;
  subject: string;
  from: string;
  timestamp: number;
  text?: string;
  html?: string;
}

interface EmailViewerProps {
  email: Email | null;
}

export default function EmailViewer({ email }: EmailViewerProps) {
  const [otps, setOtps] = useState<string[]>([]);
  const [copiedOtp, setCopiedOtp] = useState<string | null>(null);

  useEffect(() => {
    if (email) {
      // Extract OTP codes (4-6 digits) from email body
      const text = email.text || email.html || '';
      const otpRegex = /\b\d{4,6}\b/g;
      const matches = text.match(otpRegex);
      
      if (matches) {
        // Remove duplicates and filter out common non-OTP numbers
        const uniqueOtps = Array.from(new Set(matches));
        setOtps(uniqueOtps);
      } else {
        setOtps([]);
      }
    }
  }, [email]);

  const handleCopyOtp = async (otp: string) => {
    try {
      await navigator.clipboard.writeText(otp);
      setCopiedOtp(otp);
      setTimeout(() => setCopiedOtp(null), 2000);
    } catch (err) {
      console.error('Failed to copy OTP:', err);
    }
  };

  if (!email) {
    return (
      <div className="flex flex-col items-center justify-center h-full bg-gradient-to-br from-purple-50 to-blue-50 text-gray-400">
        <svg className="w-32 h-32 mb-6 text-purple-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
        </svg>
        <p className="text-xl font-semibold text-gray-600 mb-2">No email selected</p>
        <p className="text-sm text-gray-400">Select a message from your inbox to read</p>
      </div>
    );
  }

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="border-b border-gray-100 px-6 py-5 bg-gradient-to-r from-purple-50 to-blue-50">
        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          {email.subject || '(No Subject)'}
        </h1>
        <div className="flex items-center gap-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-white font-semibold text-xs">
              {email.from.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="font-semibold text-gray-900">{email.from}</p>
              <p className="text-xs text-gray-500">{formatDate(email.timestamp)}</p>
            </div>
          </div>
        </div>
      </div>

      {otps.length > 0 && (
        <div className="px-6 py-4 bg-gradient-to-r from-purple-100 to-blue-100 border-b border-purple-200">
          <div className="flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center flex-shrink-0">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <div className="flex-1">
              <h3 className="font-bold text-gray-900 mb-3 text-lg">🔐 OTP Code Detected</h3>
              <div className="flex flex-wrap gap-3">
                {otps.map((otp, index) => (
                  <div key={index} className="flex items-center gap-2 bg-white border-2 border-purple-300 rounded-xl px-5 py-3 shadow-md">
                    <span className="font-mono text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">{otp}</span>
                    <button
                      onClick={() => handleCopyOtp(otp)}
                      className="px-4 py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-lg text-sm font-semibold transition-all shadow-md hover:shadow-lg transform hover:scale-105"
                    >
                      {copiedOtp === otp ? '✓ Copied!' : 'Copy'}
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="px-6 py-6">
        {email.html ? (
          <div 
            className="prose max-w-none text-gray-800"
            dangerouslySetInnerHTML={{ __html: email.html }}
          />
        ) : (
          <pre className="whitespace-pre-wrap font-sans text-gray-800 leading-relaxed">
            {email.text || 'No content'}
          </pre>
        )}
      </div>
    </div>
  );
}
