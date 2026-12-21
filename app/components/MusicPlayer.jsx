'use client'
import { useRef, useState } from 'react'

const MusicPlayer = () => {
  const audioRef = useRef(null)
  const [playing, setPlaying] = useState(false)

  const toggle = () => {
    const audio = audioRef.current
    if (!audio) return

    if (playing) {
      audio.pause()
      setPlaying(false)
    } else {
      audio.volume = 0.3
      audio.play().then(() => setPlaying(true)).catch(() => {})
    }
  }

  return (
    <>
      <audio ref={audioRef} src='/classical.mp3' loop preload='none' />
      <button
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
        className='w-10 h-10 flex items-center justify-center rounded-full border border-gray-500 dark:border-white/50 hover:bg-gray-100 dark:hover:bg-white/10 transition'
      >
        {playing ? (
          // Pause icon
          <svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='currentColor'>
            <rect x='6' y='5' width='4' height='14' rx='1' />
            <rect x='14' y='5' width='4' height='14' rx='1' />
          </svg>
        ) : (
          // Play icon
          <svg xmlns='http://www.w3.org/2000/svg' width='18' height='18' viewBox='0 0 24 24' fill='currentColor'>
            <path d='M8 5v14l11-7z' />
          </svg>
        )}
      </button>
    </>
  )
}

export default MusicPlayer