import { motion } from 'framer-motion';
import type { AIRecommendation } from '@/types/ai';

export function AIRecommendationCard({ rec }: { rec: AIRecommendation }) {
  return (
    <motion.div whileHover={{ scale: 1.01 }} className="glass rounded-2xl p-6">
      <div className="flex gap-4">
        <img src={rec.anime?.images?.jpg?.imageUrl} className="w-24 h-32 rounded-xl object-cover" alt="" />
        <div className="flex-1">
          <div className="font-semibold text-xl">{rec.anime?.title}</div>
          <div className="text-[#a855f7] text-sm mt-1">{rec.reason}</div>
          <div className="mt-3 text-sm text-[#94a3b8] line-clamp-2">{rec.explanation}</div>
          <div className="mt-4 flex items-center gap-2">
            <div className="text-xs px-3 py-1 rounded-full bg-[#7c3aed]/20 text-[#a855f7]">
              {Math.round(rec.confidence * 100)}% match
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
