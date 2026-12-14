
interface FibonacciBoxProps {
  value: number
  isActive: boolean
}

export default function FibonacciBox({
  value,
  isActive,
}: FibonacciBoxProps) {
  return (
    <div
      aria-current={isActive ? 'true' : undefined}
      className={`
        flex h-28 w-28 shrink-0
        items-center justify-center
        select-none rounded-xl border
        font-semibold shadow-sm

        transition-[transform,translate,scale,box-shadow]
        duration-200 ease-out

        motion-safe:hover:-translate-y-[3px]
        motion-safe:hover:scale-[1.02]
        hover:shadow-[0_6px_12px_rgba(0,0,0,0.18)]
        hover:z-10
        relative

        ${
          isActive
            ? 'bg-[#4caf50] border-[#4caf50] text-white'
            : 'bg-white border-gray-200 text-gray-600'
        }

        ${value >= 1000000 ? 'text-xs' : 'text-lg'}
      `}
    >
      {value.toLocaleString('en-US')}
    </div>
  )
}