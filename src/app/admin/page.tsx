import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import AdminTable from "@/components/AdminTable";
import { redirect } from "next/navigation";

export default async function AdminPage() {
  const session = await getServerSession(authOptions);
  if (!session) redirect("/admin/login");

  return (
    <div className="space-y-6">
      <div className="rounded-2xl border p-6">
        <h1 className="text-2xl font-semibold">Solicitudes de cita</h1>
        <p className="mt-2 text-slate-700">Gestiona solicitudes entrantes.</p>
      </div>
      <AdminTable />
    </div>
  );
}