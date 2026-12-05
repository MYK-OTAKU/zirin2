import { useEffect, useRef, useState } from 'react';
import { Headphones, Pause, Play, RotateCcw, RotateCw, Volume2 } from 'lucide-react';
import type { TaleAudioTrack } from '../../domain/tale';

interface TaleAudioPlayerProps {
  tracks: TaleAudioTrack[];
  taleTitle: string;
}

const PLAYBACK_RATES = [0.75, 1, 1.25, 1.5, 1.75, 2];

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds) || seconds < 0) return '0:00';
  const minutes = Math.floor(seconds / 60);
  const remainingSeconds = Math.floor(seconds % 60);
  return `${minutes}:${String(remainingSeconds).padStart(2, '0')}`;
}

export function TaleAudioPlayer({ tracks, taleTitle }: TaleAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [activeTrackId, setActiveTrackId] = useState(tracks[0]?.id ?? '');
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [playbackRate, setPlaybackRate] = useState(1);
  const [error, setError] = useState('');

  const activeTrack = tracks.find((track) => track.id === activeTrackId) ?? tracks[0];

  useEffect(() => {
    setActiveTrackId(tracks[0]?.id ?? '');
  }, [tracks]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = volume;
    audio.playbackRate = playbackRate;
  }, [volume, playbackRate, activeTrackId]);

  useEffect(() => {
    setCurrentTime(0);
    setDuration(0);
    setIsPlaying(false);
    setError('');
  }, [activeTrackId]);

  const togglePlayback = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      setError('');
      void audio.play().catch(() => {
        setIsPlaying(false);
        setError('La lecture de ce fichier audio est impossible pour le moment.');
      });
    } else {
      audio.pause();
    }
  };

  const skip = (seconds: number) => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.currentTime = Math.min(Math.max(0, audio.currentTime + seconds), duration || audio.duration || 0);
  };

  if (!activeTrack) return null;

  return (
    <section
      aria-label={`Lecteur audio du conte ${taleTitle}`}
      className="mt-6 rounded-2xl border border-zirin-primary/20 bg-white/90 p-4 shadow-sm sm:p-5"
    >
      <audio
        ref={audioRef}
        src={activeTrack.src}
        preload="none"
        onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
        onLoadedMetadata={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onDurationChange={(event) => setDuration(Number.isFinite(event.currentTarget.duration) ? event.currentTarget.duration : 0)}
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => setIsPlaying(false)}
        onError={() => {
          setIsPlaying(false);
          setError('Ce fichier audio ne peut pas être chargé. Réessayez plus tard.');
        }}
      >
        Votre navigateur ne prend pas en charge la lecture audio.
      </audio>

      <div className="flex items-center gap-3">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zirin-sand text-zirin-brown">
          <Headphones className="h-5 w-5" aria-hidden="true" />
        </span>
        <div className="min-w-0 flex-1">
          <p className="font-semibold text-zirin-ink">Écouter le conte</p>
          <p className="truncate text-sm text-zirin-ink-muted">
            {activeTrack.label}
            {activeTrack.narrator ? ` · ${activeTrack.narrator}` : ''}
            {activeTrack.voiceType === 'synthetic' ? ' · Voix de synthèse' : ''}
          </p>
        </div>
        {tracks.length > 1 && (
          <label className="sr-only" htmlFor="tale-audio-track">Choisir une version audio</label>
        )}
        {tracks.length > 1 && (
          <select
            id="tale-audio-track"
            value={activeTrack.id}
            onChange={(event) => setActiveTrackId(event.target.value)}
            className="max-w-32 rounded-lg border border-zirin-brown/20 bg-zirin-ivory px-2 py-2 text-xs text-zirin-ink sm:max-w-44 sm:text-sm"
          >
            {tracks.map((track) => (
              <option key={track.id} value={track.id}>{track.label} · {track.language}</option>
            ))}
          </select>
        )}
      </div>

      <div className="mt-4 flex items-center gap-3">
        <button
          type="button"
          onClick={togglePlayback}
          aria-label={isPlaying ? 'Mettre en pause' : 'Lire le conte'}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-zirin-primary text-white transition hover:bg-zirin-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
        >
          {isPlaying ? <Pause className="h-5 w-5" aria-hidden="true" /> : <Play className="h-5 w-5 translate-x-0.5" aria-hidden="true" />}
        </button>
        <button
          type="button"
          onClick={() => skip(-10)}
          aria-label="Reculer de 10 secondes"
          className="flex h-10 w-10 items-center justify-center rounded-full text-zirin-brown hover:bg-zirin-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
        >
          <RotateCcw className="h-5 w-5" aria-hidden="true" />
          <span className="sr-only">10 secondes</span>
        </button>
        <button
          type="button"
          onClick={() => skip(10)}
          aria-label="Avancer de 10 secondes"
          className="flex h-10 w-10 items-center justify-center rounded-full text-zirin-brown hover:bg-zirin-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zirin-primary"
        >
          <RotateCw className="h-5 w-5" aria-hidden="true" />
        </button>
        <div className="min-w-0 flex-1">
          <label className="sr-only" htmlFor="tale-audio-progress">Position dans le conte audio</label>
          <input
            id="tale-audio-progress"
            type="range"
            min={0}
            max={duration || 0}
            step={1}
            value={Math.min(currentTime, duration || 0)}
            onChange={(event) => {
              const nextTime = Number(event.target.value);
              if (audioRef.current) audioRef.current.currentTime = nextTime;
              setCurrentTime(nextTime);
            }}
            disabled={!duration}
            className="w-full accent-[var(--color-zirin-primary)]"
          />
          <div className="flex justify-between text-xs tabular-nums text-zirin-ink-muted">
            <span>{formatTime(currentTime)}</span>
            <span>{formatTime(duration)}</span>
          </div>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-zirin-brown/10 pt-3">
        <label className="flex items-center gap-2 text-xs text-zirin-ink-muted">
          <Volume2 className="h-4 w-4" aria-hidden="true" />
          <span className="sr-only">Volume</span>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={volume}
            onChange={(event) => setVolume(Number(event.target.value))}
            aria-label="Volume"
            className="w-20 accent-[var(--color-zirin-primary)]"
          />
        </label>
        <label className="flex items-center gap-2 text-xs text-zirin-ink-muted">
          Vitesse
          <select
            value={playbackRate}
            onChange={(event) => setPlaybackRate(Number(event.target.value))}
            className="rounded-lg border border-zirin-brown/20 bg-zirin-ivory px-2 py-1.5 text-zirin-ink"
            aria-label="Vitesse de lecture"
          >
            {PLAYBACK_RATES.map((rate) => (
              <option key={rate} value={rate}>{rate}×</option>
            ))}
          </select>
        </label>
      </div>

      {error && <p role="status" className="mt-3 text-sm text-red-700">{error}</p>}
      {activeTrack.credit && <p className="mt-2 text-xs text-zirin-ink-muted">{activeTrack.credit}</p>}
      {activeTrack.rights && <p className="mt-1 text-xs text-zirin-ink-muted">{activeTrack.rights}</p>}
    </section>
  );
}
