import { Link } from '@tanstack/react-router'
import { motion } from 'framer-motion'

interface GenreCardProps {
  name: string
  count?: number
  icon?: React.ReactNode
}

export function GenreCard({ name, count, icon }: GenreCardProps) {
  return (
    <Link to={`/genre/${name.toLowerCase()}`} className="group">
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="glass flex h-28 flex-col justify-between rounded-2xl p-6 transition-all group-hover:border-[#7c3aed]/40"
      >
        <div className="flex items-center gap-3">
          {icon && <div className="text-[#a855f7]">{icon}</div>}
          <span className="font-semibold text-xl text-white">{name}</span>
        </div>
        {count && <span className="text-sm text-[#94a3b8]">{count} titles</span>}
      </motion.div>
    </Link>
  )
}
