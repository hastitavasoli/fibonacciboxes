interface BoxCountInputProps {
  value: string
  min: number
  max: number
  onChange: (value: string) => void
  onBlur: () => void
}

export default function BoxCountInput({
  value,
  min,
  max,
  onChange,
  onBlur,
}: BoxCountInputProps) {
  return (
    <div className="mb-6 flex items-center justify-center gap-3">
      <label
        htmlFor="box-count"
        className="text-sm text-gray-600"
      >
        Number of boxes ({min}-{max})
      </label>

      <input
        id="box-count"
        type="number"
        min={min}
        max={max}
        step={1}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        onBlur={onBlur}
        className="
          w-20 rounded-md bg-neutral-900
          px-3 py-1.5 text-sm text-white
        "
      />
    </div>
  )
}