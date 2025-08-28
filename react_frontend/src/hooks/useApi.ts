/**
 * API Data Management Hooks for BundlPay React Frontend
 */

import { useState, useEffect, useCallback } from 'react';
import { apiClient, Bill, Payment, Vendor, PaginatedResponse, ApiResponse } from '../services/api';

// Generic API hook for data fetching
export function useApiData<T>(
  fetchFunction: () => Promise<T>,
  dependencies: any[] = []
) {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      const result = await fetchFunction();
      setData(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred');
    } finally {
      setLoading(false);
    }
  }, dependencies);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

// Generic mutation hook
export function useApiMutation<T, R>(
  mutationFunction: (data: T) => Promise<R>
) {
  const [data, setData] = useState<R | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const mutate = async (mutationData: T) => {
    try {
      setLoading(true);
      setError(null);
      const result = await mutationFunction(mutationData);
      setData(result);
      return result;
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'An error occurred';
      setError(errorMessage);
      throw new Error(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return { data, loading, error, mutate };
}

// Bills hooks
export function useBills(page = 1, pageSize = 20) {
  return useApiData<PaginatedResponse<Bill>>(
    () => apiClient.getBills(page, pageSize),
    [page, pageSize]
  );
}

export function useBill(id: number) {
  return useApiData<Bill>(
    () => apiClient.getBill(id),
    [id]
  );
}

export function useCreateBill() {
  return useApiMutation<Partial<Bill>, ApiResponse<Bill>>(
    (billData) => apiClient.createBill(billData)
  );
}

export function useUpdateBill(id: number) {
  return useApiMutation<Partial<Bill>, ApiResponse<Bill>>(
    (updates) => apiClient.updateBill(id, updates)
  );
}

export function useDeleteBill(id: number) {
  return useApiMutation<void, ApiResponse<void>>(
    () => apiClient.deleteBill(id)
  );
}

export function useBillStats() {
  return useApiData<any>(
    () => apiClient.getBillStats(),
    []
  );
}

export function useSearchBills(query: string, page = 1, pageSize = 20) {
  return useApiData<PaginatedResponse<Bill>>(
    () => apiClient.searchBills(query, page, pageSize),
    [query, page, pageSize]
  );
}

// Payments hooks
export function usePayments(page = 1, pageSize = 20) {
  return useApiData<PaginatedResponse<Payment>>(
    () => apiClient.getPayments(page, pageSize),
    [page, pageSize]
  );
}

export function usePayment(id: number) {
  return useApiData<Payment>(
    () => apiClient.getPayment(id),
    [id]
  );
}

export function useCreatePayment() {
  return useApiMutation<Partial<Payment>, ApiResponse<Payment>>(
    (paymentData) => apiClient.createPayment(paymentData)
  );
}

export function useUpdatePayment(id: number) {
  return useApiMutation<Partial<Payment>, ApiResponse<Payment>>(
    (updates) => apiClient.updatePayment(id, updates)
  );
}

export function useDeletePayment(id: number) {
  return useApiMutation<void, ApiResponse<void>>(
    () => apiClient.deletePayment(id)
  );
}

// Vendors hooks
export function useVendors(page = 1, pageSize = 20) {
  return useApiData<PaginatedResponse<Vendor>>(
    () => apiClient.getVendors(page, pageSize),
    [page, pageSize]
  );
}

export function useCreateVendor() {
  return useApiMutation<Partial<Vendor>, ApiResponse<Vendor>>(
    (vendorData) => apiClient.createVendor(vendorData)
  );
}

// Dashboard hooks
export function useDashboardMetrics() {
  return useApiData<any>(
    () => apiClient.getDashboardMetrics(),
    []
  );
}

// Webhook hooks
export function useSendChatMessage() {
  return useApiMutation<{ message: string, webhookUrl?: string }, ApiResponse<any>>(
    ({ message, webhookUrl }) => apiClient.sendChatMessage(message, webhookUrl)
  );
}

export function useTestWebhook() {
  return useApiMutation<string, ApiResponse<any>>(
    (url) => apiClient.testWebhook(url)
  );
}

// Health check hook
export function useHealthCheck() {
  return useApiData<any>(
    () => apiClient.healthCheck(),
    []
  );
}

