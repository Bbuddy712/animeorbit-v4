import { SectionHeader } from '@/components/ui/SectionHeader';
import { AIRecommendationCard } from './AIRecommendationCard';

export function AIHomeSection({ title, recommendations }: { title: string; recommendations: any[] }) {
  if (!recommendations?.length) return null;
  return (
    <div className="container py-8">
      <SectionHeader title={title} />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {recommendations.map((rec, i) => <AIRecommendationCard key={i} rec={rec} />)}
      </div>
    </div>
  );
}
