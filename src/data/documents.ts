export interface DocumentItem {
  id: string;
  title: string;
  subtitle: string;
  price?: number;
}

export const documents: DocumentItem[] = [
  {
    id: 'tor',
    title: 'Transcript of Records',
    subtitle: 'Official academic records',
    price: 150,
  },
  {
    id: 'diploma',
    title: 'Diploma Copy',
    subtitle: 'Certified true copy',
    price: 200,
  },
  {
    id: 'coe',
    title: 'Certificate of Enrollment',
    subtitle: 'Proof of enrollment',
    price: 150,
  },
  {
    id: 'gmc',
    title: 'Good Moral Certificate',
    subtitle: 'Character certificate',
    price: 200,
  },
  {
    id: 'other',
    title: 'Other',
    subtitle: 'Specify your document',
  },
];
