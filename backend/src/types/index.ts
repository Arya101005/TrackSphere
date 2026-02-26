export interface User {
  id: number;
  name: string;
  email: string;
  password: string;
  role: 'user' | 'admin';
  created_at: Date;
}

export interface Incident {
  id: number;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Closed';
  created_by: number;
  assigned_to: number | null;
  created_at: Date;
}

export interface AuthRequest {
  user?: {
    id: number;
    email: string;
    role: string;
  };
}
