import useFlashlight from '../hooks/useFlashlight.js'

export default function Flashlight() {
  useFlashlight()
  return <div className="veil" aria-hidden="true" />
}
