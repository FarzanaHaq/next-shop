
import { auth } from "../../../auth";
import { redirect } from "next/navigation";
import AddProductForm from "../../../components/AddProductForm";

export default async function AddPage() {
  const session = await auth();

  if (!session?.user) {
    redirect("/login");
  }

  return <AddProductForm />;
}