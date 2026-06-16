import { createFileRoute } from "@tanstack/react-router";
import { WeddingExpensesPage } from "@/components/pages/wedding-expenses-page";

export const Route = createFileRoute("/wedding-expenses")({
  component: WeddingExpensesPage,
});