import { useNavigate } from "react-router-dom";
import GenericDataTable from "@/components/GenericDataTable";
import { useGet } from "@/hooks/useGet";

export default function PackagesList() {
  const navigate = useNavigate();
  const { data, isLoading } = useGet({
    key: "packages",
    url: "/packages",
    enabled: false, // Enable when your backend /packages endpoint is ready
  });

  const packages = data?.data || data || [];

  const columns = [
    { accessorKey: "name", header: "Package Name" },
    { accessorKey: "price", header: "Price" },
    { accessorKey: "duration", header: "Duration" },
    { accessorKey: "status", header: "Status" },
  ];

  return (
    <GenericDataTable
      title="Packages"
      columns={columns}
      data={packages}
      isLoading={isLoading}
      queryKey="packages"
      editApiUrl="/packages"
      deleteApiUrl="/packages"
      onAdd={() => navigate("/packages/add")}
      onEdit={(item) =>
        navigate(`/packages/edit/${item.id || item._id}`, { state: { item } })
      }
    />
  );
}
