import { useStarterPacks } from '@/hooks/use-ai';
import { StarterPackCard } from './StarterPackCard';

export function StarterPackGrid() {
  const { data: packs = [] } = useStarterPacks();
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {packs.map((pack) => <StarterPackCard key={pack.id} pack={pack} />)}
    </div>
  );
}
