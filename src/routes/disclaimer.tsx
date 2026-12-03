import { createFileRoute } from "@tanstack/react-router";
import { DisclaimerPage } from "@/components/site/content-pages";
import { pageHead } from "@/lib/site-content";
export const Route = createFileRoute("/disclaimer")({
  head: () =>
    pageHead(
      "Giới hạn dịch vụ giáo dục",
      "Giáo dục kỹ năng sống không thay thế chẩn đoán, điều trị hoặc trị liệu tâm lý.",
    ),
  component: DisclaimerPage,
});
