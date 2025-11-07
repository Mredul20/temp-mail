'use client';

interface Email {
  _id: string;
  subject: string;
  from: string;
  timestamp: number;
  text?: string;
  html?: string;
}

interface InboxListProps {
  emails: Email[];
  selectedEmail: Email | null;
  onSelectEmail: (email: Email) => void;
}

export default function InboxList({ emails, selectedEmail, onSelectEmail }: InboxListProps) {
  const formatTimestamp = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    
    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins}m ago`;
    if (diffMins < 1440) return `${Math.floor(diffMins / 60)}h ago`;
    
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <div className="h-full flex flex-col">
      <div className="px-6 py-4 border-b border-gray-100 bg-gradient-to-r from-purple-50 to-blue-50">
        <h2 className="text-lg font-bold text-gray-800">Inbox</h2>
        <p className="text-sm text-gray-600 mt-1">{emails.length} message{emails.length !== 1 ? 's' : ''}</p>
      </div>
      
      {emails.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-gray-400 p-6">
          <svg className="w-20 h-20 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
          </svg>
          <p className="text-center text-sm font-medium">No messages yet</p>
          <p className="text-center text-xs mt-2 text-gray-400">Your emails will appear here</p>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto">
          {emails.map((email) => (
            <div
              key={email._id}
              onClick={() => onSelectEmail(email)}
              className={`px-6 py-4 cursor-pointer transition-all border-b border-gray-100 hover:bg-purple-50 ${
                selectedEmail?._id === email._id ? 'bg-gradient-to-r from-purple-100 to-blue-100 border-l-4 border-l-purple-600' : ''
              }`}
            >
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-semibold text-gray-900 text-sm truncate pr-2">
                  {email.subject || '(No Subject)'}
                </h3>
                <span className="text-xs text-gray-500 whitespace-nowrap">
                  {formatTimestamp(email.timestamp)}
                </span>
              </div>
              <p className="text-sm text-gray-600 truncate">
                {email.from}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
