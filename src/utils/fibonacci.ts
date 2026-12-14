export function generateFibonacci(count: number): number[] {
  const numbers: number[] = []

  let a = 1
  let b = 1

  for (let i = 0; i < count; i++) {
    numbers.push(a)

    const next = a + b
    a = b
    b = next
  }

  return numbers
}