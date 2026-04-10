export type RequestStatus = 'pending' | 'approved' | 'rejected' | 'ready';
export type StaffFilter = 'all' | RequestStatus;

export interface RequestItem {
  ref: string;
  document: string;
  user: string;
  date: string;
  time: string;
  status: RequestStatus;
}

export interface TrackerStep {
  title: string;
  description: string;
  meta?: string;
  state: 'done' | 'current' | 'upcoming';
  icon: 'check' | 'clock' | 'box' | 'truck' | 'home';
}

export interface TrackerOrder {
  orderNumber: string;
  document: string;
  placed: string;
  estimate: string;
  currentStatus: string;
  steps: TrackerStep[];
}

export const initialRequests: RequestItem[] = [
  {
    ref: 'REF-2026-001',
    document: 'Transcript of Records',
    user: 'John Doe',
    date: 'Mar 5, 2026',
    time: '10:00 AM',
    status: 'approved',
  },
  {
    ref: 'REF-2026-002',
    document: 'Diploma Copy',
    user: 'John Doe',
    date: 'Feb 28, 2026',
    time: '2:00 PM',
    status: 'ready',
  },
  {
    ref: 'REF-2026-003',
    document: 'Good Moral Certificate',
    user: 'Jane Smith',
    date: 'Mar 10, 2026',
    time: '11:00 AM',
    status: 'pending',
  },
];

export const trackerOrder: TrackerOrder = {
  orderNumber: 'ALM-2026-0001',
  document: 'Transcript (TOR)',
  placed: 'Feb 22, 2026 - 10:30 AM',
  estimate: 'March 1, 2026',
  currentStatus: 'Processing..',
  steps: [
    {
      title: 'Order Placed',
      description: 'Your request has been submitted',
      meta: 'Feb 22, 2026 - 10:30 AM',
      state: 'done',
      icon: 'check',
    },
    {
      title: 'Processing',
      description: 'Document is being prepared by the Registrar',
      meta: 'In Progress...',
      state: 'current',
      icon: 'clock',
    },
    {
      title: 'Quality Check',
      description: 'Document is being prepared by the Registrar',
      state: 'upcoming',
      icon: 'box',
    },
    {
      title: 'Out for Delivery',
      description: 'On its way to your address',
      state: 'upcoming',
      icon: 'truck',
    },
    {
      title: 'Delivered',
      description: 'Document has been received',
      state: 'upcoming',
      icon: 'home',
    },
  ],
};
