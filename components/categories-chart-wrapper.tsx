import { CategoriesChart } from "@/components/categories-chart";
import { getClosedIncidentsByCategories } from "@/lib/helpers";

export async function CategoriesChartWrapper () {

    const data = await getClosedIncidentsByCategories();

    return <CategoriesChart data={data} />
}