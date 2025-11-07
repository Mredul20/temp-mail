// Type definitions for the Temp Mail application

export interface Email {
  _id: string;
  subject: string;
  from: string;
  timestamp: number;
  text?: string;
  html?: string;
}

export interface TempInbox {
  email: string;
  tag: string;
}

export interface GenerateInboxResponse {
  email: string;
  tag: string;
}

export interface FetchInboxResponse {
  emails: Email[];
  count: number;
}
