/// Build this component like Temp-Mail:
/// - Show temp email address
/// - Copy email button
/// - Refresh inbox button
/// Data comes from TestMail API {email, domain}
/// Use Tailwind UI styling

'use client';

import { useState } from 'react';

interface EmailAddressBoxProps {
  email: string;
  onRefresh: () => void;
  onGenerateNew: () => void;
}

export default function EmailAddressBox({ email, onRefresh, onGenerateNew }: EmailAddressBoxProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  };

  return (
    <div className="bg-white shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="text-center mb-6">
          <h2 className="text-lg font-semibold text-gray-700 mb-2">Your Temporary Email Address</h2>
          <p className="text-sm text-gray-500">Forget about spam, advertising mailings, hacking and attacking robots.</p>
        </div>
        
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-col sm:flex-row items-center gap-3">
            <div className="flex-1 w-full relative">
              <input
                type="text"
                value={email}
                readOnly
                className="w-full bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200 rounded-xl px-6 py-4 text-center text-lg font-mono text-gray-800 focus:outline-none focus:border-purple-400 transition-colors"
              />
            </div>
            
            <div className="flex gap-2">
              <button
                onClick={handleCopy}
                className="px-6 py-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white rounded-xl transition-all font-medium text-sm shadow-lg hover:shadow-xl transform hover:scale-105 flex items-center gap-2"
              >
                {copied ? (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    Copied!
                  </>
                ) : (
                  <>
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                    Copy
                  </>
                )}
              </button>
              
              <button
                onClick={onRefresh}
                className="px-6 py-4 bg-white hover:bg-gray-50 text-purple-600 border-2 border-purple-200 rounded-xl transition-all font-medium text-sm shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Refresh
              </button>
              
              <button
                onClick={onGenerateNew}
                className="px-6 py-4 bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200 rounded-xl transition-all font-medium text-sm shadow-md hover:shadow-lg flex items-center gap-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                </svg>
                Change
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
