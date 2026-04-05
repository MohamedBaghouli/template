import { useCustomCursor } from '../hooks/useCustomCursor'

export default function CustomCursor() {
  const cursorRef = useCustomCursor(0.12)

  return (
    <div
      ref={cursorRef}
      className="custom-cursor"
    >
      <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        {/* 4-petal flower shape — petals tagged for contextual color swap */}
        <path
          data-petal
          fill="#4CAF50"
          d="M50 0 A 25 25 0 0 1 50 50 A 25 25 0 0 1 100 50 A 25 25 0 0 1 50 50 A 25 25 0 0 1 50 100 A 25 25 0 0 1 50 50 A 25 25 0 0 1 0 50 A 25 25 0 0 1 50 50 Z"
        />
        {/* Center dot */}
        <circle data-center cx="50" cy="50" r="15" fill="#FFF" />
      </svg>
    </div>
  )
}
