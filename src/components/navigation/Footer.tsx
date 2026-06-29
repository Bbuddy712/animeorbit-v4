import { Link } from '@tanstack/react-router'
import { Sparkles, Heart } from 'lucide-react'

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 bg-[#070B14] mt-auto">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-r from-[#7C3AED] to-[#EC4899] rounded-2xl blur-xl opacity-50" />
                <div className="relative w-10 h-10 bg-gradient-to-br from-[#7C3AED] to-[#EC4899] rounded-2xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
              </div>
              <span className="text-xl font-bold text-white">AnimeOrbit</span>
            </div>
            <p className="text-white/60 leading-relaxed mb-4">
              The ultimate AI-powered anime universe. Discover, watch, and explore thousands of anime.
            </p>
            <div className="flex items-center gap-2 text-white/40 text-sm">
              <span>Made with</span>
              <Heart className="w-4 h-4 text-[#EC4899] fill-current" />
              <span>for anime fans</span>
            </div>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-white font-semibold mb-4">Explore</h3>
            <ul className="space-y-3 text-sm">
              <li><Link to="/search" className="text-white/60 hover:text-white transition-colors">Browse Anime</Link></li>
              <li><Link to="/search?tab=trending" className="text-white/60 hover:text-white transition-colors">Trending</Link></li>
              <li><Link to="/search?tab=seasonal" className="text-white/60 hover:text-white transition-colors">Seasonal</Link></li>
              <li><Link to="/search?tab=top" className="text-white/60 hover:text-white transition-colors">Top Rated</Link></li>
            </ul>
          </div>

          {/* Community */}
          <div>
            <h3 className="text-white font-semibold mb-4">Community</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Forums</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Reviews</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Collections</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Recommendations</a></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-semibold mb-4">Support</h3>
            <ul className="space-y-3 text-sm">
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Contact Us</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="text-white/60 hover:text-white transition-colors">Terms of Service</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
          <p className="text-white/40">
            © {new Date().getFullYear()} AnimeOrbit V3. All rights reserved.
          </p>
          <div className="flex items-center gap-6 text-white/40">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">Discord</a>
            <a href="#" className="hover:text-white transition-colors">Instagram</a>
          </div>
        </div>
      </div>

      {/* Background Glow */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[#7C3AED] rounded-full blur-3xl opacity-5 pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#EC4899] rounded-full blur-3xl opacity-5 pointer-events-none" />
    </footer>
  )
}
