/**
 * API Test Module
 * Test all API endpoints to ensure they work correctly
 */

import { authApi } from './authApi';
import { adminApi } from './adminApi';
import { awardsApi } from './awardsApi';
import { contactApi } from './contactApi';
import { projectsApi } from './projectsApi';
import { dashboardApi } from './dashboardApi';
import { usersApi } from './usersApi';

export interface ApiTestResult {
  endpoint: string;
  method: string;
  success: boolean;
  error?: string;
  responseTime?: number;
}

export class ApiTester {
  private results: ApiTestResult[] = [];

  async testAllEndpoints(): Promise<ApiTestResult[]> {
    this.results = [];
    
    console.log('🧪 Starting API tests...');

    // Test public endpoints first
    await this.testPublicEndpoints();
    
    // Test authenticated endpoints (will fail if not logged in, but should not crash)
    await this.testAuthenticatedEndpoints();

    console.log('✅ API tests completed');
    return this.results;
  }

  private async testPublicEndpoints() {
    console.log('🔓 Testing public endpoints...');

    // Test health endpoints
    await this.testEndpoint('Health Check', 'GET', async () => {
      return await dashboardApi.checkHealth();
    });

    await this.testEndpoint('Readiness Check', 'GET', async () => {
      return await dashboardApi.checkReadiness();
    });

    // Test public awards endpoint
    await this.testEndpoint('Get Awards (Public)', 'GET', async () => {
      return await awardsApi.getAwards({ isPublished: true });
    });

    // Test public projects endpoints
    await this.testEndpoint('Get Featured Projects', 'GET', async () => {
      return await projectsApi.getFeaturedProjects(6);
    });

    await this.testEndpoint('Get Projects Summary', 'GET', async () => {
      return await projectsApi.getProjectsSummary({ IsPublished: true, Page: 1, PageSize: 10 });
    });

    // Test contact creation (public)
    await this.testEndpoint('Create Contact Message', 'POST', async () => {
      return await contactApi.createContactMessage({
        fullName: 'Test User',
        emailAddress: 'test@example.com',
        subject: 'API Test',
        message: 'This is a test message from API testing'
      });
    });
  }

  private async testAuthenticatedEndpoints() {
    console.log('🔐 Testing authenticated endpoints...');

    // Test admin endpoints (will fail if not authenticated as admin)
    await this.testEndpoint('Get Admin Requests', 'GET', async () => {
      return await adminApi.getAdminRequests();
    });

    await this.testEndpoint('Get Users', 'GET', async () => {
      return await adminApi.getUsers();
    });

    // Test dashboard stats
    await this.testEndpoint('Get Dashboard Stats', 'GET', async () => {
      return await dashboardApi.getDashboardStats();
    });

    // Test contact management endpoints
    await this.testEndpoint('Get Contact Messages', 'GET', async () => {
      return await contactApi.getContactMessages({ Page: 1, PageSize: 10 });
    });

    // Test project management endpoints
    await this.testEndpoint('Get All Projects', 'GET', async () => {
      return await projectsApi.getProjects({ Page: 1, PageSize: 10 });
    });

    await this.testEndpoint('Get Project Analytics', 'GET', async () => {
      return await projectsApi.getProjectAnalytics();
    });

    // Test auth endpoints
    await this.testEndpoint('Get Current User', 'GET', async () => {
      return await authApi.getCurrentUser();
    });
  }

  private async testEndpoint(name: string, method: string, testFn: () => Promise<any>): Promise<void> {
    const startTime = Date.now();
    
    try {
      await testFn();
      const responseTime = Date.now() - startTime;
      
      this.results.push({
        endpoint: name,
        method,
        success: true,
        responseTime
      });
      
      console.log(`✅ ${name} (${method}) - ${responseTime}ms`);
    } catch (error: any) {
      const responseTime = Date.now() - startTime;
      
      this.results.push({
        endpoint: name,
        method,
        success: false,
        error: error.message || 'Unknown error',
        responseTime
      });
      
      console.log(`❌ ${name} (${method}) - ${error.message} (${responseTime}ms)`);
    }
  }

  getSuccessRate(): number {
    if (this.results.length === 0) return 0;
    const successCount = this.results.filter(r => r.success).length;
    return (successCount / this.results.length) * 100;
  }

  getFailedEndpoints(): ApiTestResult[] {
    return this.results.filter(r => !r.success);
  }

  getAverageResponseTime(): number {
    if (this.results.length === 0) return 0;
    const totalTime = this.results.reduce((sum, r) => sum + (r.responseTime || 0), 0);
    return totalTime / this.results.length;
  }

  generateReport(): string {
    const successRate = this.getSuccessRate();
    const avgResponseTime = this.getAverageResponseTime();
    const failedEndpoints = this.getFailedEndpoints();

    let report = `
🧪 API Test Report
==================
Total Endpoints Tested: ${this.results.length}
Success Rate: ${successRate.toFixed(1)}%
Average Response Time: ${avgResponseTime.toFixed(0)}ms

`;

    if (failedEndpoints.length > 0) {
      report += `❌ Failed Endpoints (${failedEndpoints.length}):\n`;
      failedEndpoints.forEach(endpoint => {
        report += `  - ${endpoint.endpoint} (${endpoint.method}): ${endpoint.error}\n`;
      });
      report += '\n';
    }

    report += `✅ Successful Endpoints (${this.results.filter(r => r.success).length}):\n`;
    this.results.filter(r => r.success).forEach(endpoint => {
      report += `  - ${endpoint.endpoint} (${endpoint.method}): ${endpoint.responseTime}ms\n`;
    });

    return report;
  }
}

// Export singleton instance
export const apiTester = new ApiTester();

// Export test function for easy use
export const testAllApis = async (): Promise<ApiTestResult[]> => {
  return await apiTester.testAllEndpoints();
};
