export interface User {
  id: number;
  name: string;
  email: string;
  role: 'user' | 'admin';
}

export interface Incident {
  id: number;
  title: string;
  description: string;
  status: 'Open' | 'In Progress' | 'Closed';
  created_by: number;
  assigned_to: number | null;
  created_at: string;
  creator_name?: string;
  assignee_name?: string;
}

export interface AuthResponse {
  message: string;
  user: User;
  token: string;
}

export interface IncidentStats {
  total: string;
  open: string;
  in_progress: string;
  closed: string;
}
