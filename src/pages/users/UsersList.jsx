import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { useGet } from "@/hooks/useGet";

export default function UsersList() {
  const navigate = useNavigate();
  const { data, isLoading } = useGet({
    key: "users",
    url: "/users",
    enabled: false, // Enable when your backend /users endpoint is ready
  });

  const users = data?.data || data || [];

  const columns = [
    { accessorKey: "name", header: "Name" },
    { accessorKey: "email", header: "Email" },
    { accessorKey: "role", header: "Role" },
    { accessorKey: "status", header: "Status" },
  ];

  return (
    <GenericDataTable
      title="Users"
      columns={columns}
      data={users}
      isLoading={isLoading}
      queryKey="users"
      editApiUrl="/users"
      deleteApiUrl="/users"
      onAdd={() => navigate("/users/add")}
      onEdit={(item) =>
        navigate(`/users/edit/${item.id || item._id}`, { state: { item } })
      }
    />
  );
}
