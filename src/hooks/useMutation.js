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
 * Custom mutation hook (POST / PUT / PATCH) wrapping TanStack Query, Axios, and Sonner.
 *
 * @param {Object} config
 * @param {string|Function} config.url - Endpoint string or `(variables) => string`
 * @param {string} [config.method="post"] - HTTP method ("post" | "put" | "patch")
 * @param {Array} [config.invalidateKeys=[]] - Query keys to invalidate on success
 * @param {string} [config.successMessage] - Optional toast message on success
 * @param {string} [config.errorMessage="Something went wrong"] - Fallback toast message on error
 */
export function useMutation({
  url,
  method = "post",
  invalidateKeys = [],
  successMessage,
  errorMessage = "Something went wrong",
  onSuccess,
  onError,
  ...options
}) {
  const queryClient = useQueryClient();

  return useTanstackMutation({
    mutationFn: async (variables) => {
      const endpoint = typeof url === "function" ? url(variables) : url;
      const payload =
        variables && typeof variables === "object" && "data" in variables
          ? variables.data
          : variables;

      const { data } = await api[method.toLowerCase()](endpoint, payload);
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
