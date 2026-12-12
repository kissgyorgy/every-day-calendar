import {
  Check,
  Palette,
  RotateCwSquare,
  Volume2,
  VolumeX,
  X,
} from "lucide-react"
import { themes } from "../themes"

const colors = {
  Default: "",
  Honey: "#ffb438",
  Coral: "#ff7966",
  Rose: "#ff88bf",
  Lilac: "#c299ff",
  Sky: "#63c4ff",
  Mint: "#5adfa6",
}

export default function Settings({
  theme,
  setTheme,
  color,
  setColor,
  muted,
  toggleMute,
  horizontal,
  onRotate,
}) {
  const rotateLabel = horizontal
    ? "Rotate board to vertical"
    : "Rotate board to horizontal"
  const soundAction = muted ? "Enable sound" : "Mute sound"
  return (
    <div className="settings">
      <div role="group" aria-label="Theme" className="themes">
        {themes.map(({ name }) => (
          <button
            key={name}
            className="theme"
            aria-label={`${name} theme`}
            aria-pressed={theme === name}
            onClick={() => setTheme(name)}
          >
            <span className="swatch" data-swatch={name}>
              {theme === name && <Check />}
            </span>
            {name}
          </button>
        ))}
      </div>
      <button
        className="tool"
        title={soundAction}
        aria-label={soundAction}
        onClick={toggleMute}
      >
        {muted ? <VolumeX /> : <Volume2 />}
      </button>
      <button
        className="tool light-picker"
        title="Light color"
        aria-label="Light color"
        popoverTarget="colors"
      >
        <Palette />
      </button>
      <button
        className="tool rotate"
        aria-label={rotateLabel}
        title={rotateLabel}
        onClick={onRotate}
      >
        <RotateCwSquare /> Rotate
      </button>
      <div id="colors" popover="auto">
        <div>
          Light color
          <button aria-label="Close" popoverTarget="colors">
            <X />
          </button>
        </div>
        <div>
          {Object.entries(colors).map(([name, value]) => (
            <button
              key={name}
              className="color"
              title={name}
              aria-label={name}
              style={{ backgroundColor: value }}
              aria-pressed={value === color}
              onClick={() => setColor(value)}
            >
              {value === color && <Check />}
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
