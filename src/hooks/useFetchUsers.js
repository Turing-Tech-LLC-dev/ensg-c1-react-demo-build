import { useQuery } from "@tanstack/react-query";
import { fetchUsers } from "../services/users";

export function useFetchUsers(limit) {
    const { isPending, isError, data, error } = useQuery({
        queryKey: ['users', limit],
        queryFn: () => fetchUsers(limit),
  });

  return {
    isPending,
    isError,
    data,
    error
  }
}