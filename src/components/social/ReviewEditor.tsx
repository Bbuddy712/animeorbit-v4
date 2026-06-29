import { useState } from 'react';
import { useCreateReview } from '@/hooks/use-social';

export function ReviewEditor({ animeId }: { animeId: number }) {
  const [rating, setRating] = useState(8);
  const [body, setBody] = useState('');
  const createReview = useCreateReview();

  const handleSubmit = () => {
    createReview.mutate({ animeId, rating, body, hasSpoilers: false });
    setBody('');
  };

  return (
    <div className="glass rounded-2xl p-6">
      <div className="flex items-center gap-4 mb-4">
        <input type="range" min="1" max="10" value={rating} onChange={e => setRating(+e.target.value)} className="flex-1" />
        <div className="text-3xl font-bold text-[#a855f7] w-12 text-center">{rating}</div>
      </div>
      <textarea
        value={body}
        onChange={e => setBody(e.target.value)}
        placeholder="Write your thoughts..."
        className="w-full h-32 rounded-xl bg-black/40 p-4 resize-y"
      />
      <button onClick={handleSubmit} className="mt-4 btn btn-primary w-full">Post Review</button>
    </div>
  );
}
