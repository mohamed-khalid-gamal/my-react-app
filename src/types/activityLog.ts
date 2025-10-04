/**
 * Activity Log Types
 * For tracking user actions and system events
 */

export type ActivityType = 
  | 'CREATE'
  | 'UPDATE'
  | 'DELETE'
  | 'VIEW'
  | 'LOGIN'
  | 'LOGOUT'
  | 'ERROR'
  | 'API_CALL'
  | 'PERMISSION_DENIED';

export type ActivityCategory = 
  | 'PROJECT'
  | 'USER'
  | 'AUTH'
  | 'SYSTEM'
  | 'API'
  | 'SECURITY';

export interface ActivityLog {
  id: string;
  timestamp: Date;
  type: ActivityType;
  category: ActivityCategory;
  userId?: string;
  userName?: string;
  userRole?: string;
  action: string;
  description: string;
  metadata?: Record<string, any>;
  ipAddress?: string;
  userAgent?: string;
  error?: {
    message: string;
    stack?: string;
    code?: string;
  };
  duration?: number; // in milliseconds
}

export interface ActivityLogFilter {
  type?: ActivityType[];
  category?: ActivityCategory[];
  userId?: string;
  startDate?: Date;
  endDate?: Date;
  search?: string;
}

export interface ActivityStats {
  totalActions: number;
  errorCount: number;
  userLogins: number;
  projectCreated: number;
  projectUpdated: number;
  projectDeleted: number;
  avgResponseTime: number;
  topUsers: Array<{ userId: string; userName: string; actionCount: number }>;
  activityByType: Record<ActivityType, number>;
  activityByHour: Array<{ hour: number; count: number }>;
}

