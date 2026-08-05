import { currentUser } from "@/modules/authentication/actions";
import PlanCards from "@/modules/upgrade/components/PlanCards";

async function UpgradePage() {
  const user = await currentUser();

  return (
    <div className="min-h-screen w-screen max-w-4xl mx-auto py-16 flex flex-col gap-8">
      <div className="w-full text-center">
        <h1 className="text-2xl">Upgrade your plan</h1>
      </div>
      <PlanCards user={ user } />
    </div>
  );
}

export default UpgradePage;
