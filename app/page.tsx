'use client';

import { useState, useEffect } from 'react';
import EmailAddressBox from '@/components/EmailAddressBox';
import InboxList from '@/components/InboxList';
import EmailViewer from '@/components/EmailViewer';

interface Email {
  _id: string;
  subject: string;
  from: string;
  timestamp: number;
  text?: string;
  html?: string;
}

interface TempInbox {
  email: string;
  tag: string;
}

export default function Home() {
  const [inbox, setInbox] = useState<TempInbox | null>(null);
  const [emails, setEmails] = useState<Email[]>([]);
  const [selectedEmail, setSelectedEmail] = useState<Email | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Load inbox from localStorage on mount
  useEffect(() => {
    const savedInbox = localStorage.getItem('tempInbox');
    if (savedInbox) {
      const parsed = JSON.parse(savedInbox);
      setInbox(parsed);
      fetchEmails(parsed.tag);
    } else {
      generateNewInbox();
    }
  }, []);

  const generateNewInbox = async () => {
    setIsLoading(true);
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
      });

      if (!response.ok) {
        throw new Error('Failed to generate inbox');
      }

      const data = await response.json();
      const newInbox = {
        email: data.email,
        tag: data.tag,
      };
      
      setInbox(newInbox);
      localStorage.setItem('tempInbox', JSON.stringify(newInbox));
      setEmails([]);
      setSelectedEmail(null);
    } catch (error) {
      console.error('Error generating inbox:', error);
      alert('Failed to generate new inbox. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  const fetchEmails = async (tag: string) => {
    setIsLoading(true);
    try {
      const response = await fetch(`/api/inbox?tag=${tag}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch emails');
      }

      const data = await response.json();
      setEmails(data.emails || []);
    } catch (error) {
      console.error('Error fetching emails:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleRefresh = () => {
    if (inbox) {
      fetchEmails(inbox.tag);
    }
  };

  const handleSelectEmail = (email: Email) => {
    setSelectedEmail(email);
  };

  if (!inbox) {
    return (
      <div className="h-screen flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Generating your temporary inbox...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-purple-50 via-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-blue-600 rounded-lg flex items-center justify-center">
                <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">Temp Mail</h1>
                <p className="text-xs text-gray-500">Temporary disposable email</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* Email Address Box */}
      <EmailAddressBox
        email={inbox.email}
        onRefresh={handleRefresh}
        onGenerateNew={generateNewInbox}
      />

      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden py-6">
        <div className="h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-full">
            {/* Inbox List - Left Side */}
            <div className="md:col-span-1 h-full bg-white rounded-xl shadow-lg overflow-hidden">
              <InboxList
                emails={emails}
                selectedEmail={selectedEmail}
                onSelectEmail={handleSelectEmail}
              />
            </div>

            {/* Email Viewer - Right Side */}
            <div className="md:col-span-2 h-full bg-white rounded-xl shadow-lg overflow-hidden">
              <EmailViewer email={selectedEmail} />
            </div>
          </div>
        </div>
      </div>

      {/* Loading Overlay */}
      {isLoading && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-purple-600 mx-auto"></div>
            <p className="mt-4 text-gray-600 font-medium">Loading...</p>
          </div>
        </div>
      )}
    </div>
  );
}
