interface TrailerPlayerProps {
  youtubeId: string
}

export function TrailerPlayer({ youtubeId }: TrailerPlayerProps) {
  return (
    <div className="aspect-video w-full max-w-5xl overflow-hidden rounded-3xl border border-white/10">
      <iframe
        width="100%"
        height="100%"
        src={`https://www.youtube.com/embed/${youtubeId}`}
        title="Trailer"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        className="rounded-3xl"
      />
    </div>
  )
}
