import {
  useMutation as useTanstackMutation,
  useQueryClient,
} from "@tanstack/react-query";
import { toast } from "sonner";
import api from "@/lib/axios";

function getErrorMessage(error, fallback) {
  return (
    error?.response?.data?.message ||
    error?.response?.data?.error ||
    error?.message ||
    fallback
  );
}

/**
 * Custom DELETE hook wrapping TanStack Query, Axios, and Sonner.
 *
 * @param {Object} config
 * @param {string|Function} config.url - Endpoint string or `(idOrVars) => string`
 * @param {Array} [config.invalidateKeys=[]] - Query keys to invalidate on success
 * @param {string} [config.successMessage="Deleted successfully"] - Toast message on success
 * @param {string} [config.errorMessage="Failed to delete"] - Fallback toast message on error
 */
export function useDelete({
  url,
  invalidateKeys = [],
  successMessage = "Deleted successfully",
  errorMessage = "Failed to delete",
  onSuccess,
  onError,
  ...options
}) {
  const queryClient = useQueryClient();

  return useTanstackMutation({
    mutationFn: async (variables) => {
      const endpoint =
        typeof url === "function"
          ? url(variables)
          : variables !== undefined && variables !== null
            ? `${url}/${variables}`
            : url;

      const { data } = await api.delete(endpoint);
      return data;
    },
    onSuccess: (data, variables, context) => {
      invalidateKeys.forEach((key) => {
        queryClient.invalidateQueries({
          queryKey: Array.isArray(key) ? key : [key],
        });
      });

      if (successMessage) {
        toast.success(successMessage);
      }

      onSuccess?.(data, variables, context);
    },
    onError: (error, variables, context) => {
      toast.error(getErrorMessage(error, errorMessage));
      onError?.(error, variables, context);
    },
    ...options,
  });
}
