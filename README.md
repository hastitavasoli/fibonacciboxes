# Fibonacci Boxes

An interactive, horizontally scrollable Fibonacci sequence visualizer built with React, TypeScript, Vite, and Tailwind CSS.

The application dynamically generates Fibonacci numbers based on user input and displays them in a draggable horizontal container with scroll-driven active states, smooth hover animations, and intelligent scroll position preservation.

## Features

- **Dynamic rendering:** Generate between 10 and 50 Fibonacci boxes, with a default count of 30.
- **Drag-to-scroll:** Navigate through boxes using mouse drag interactions.
- **Native scrolling:** Support for scrollbars, trackpads, keyboard navigation, and mobile touch gestures.
- **Scroll-driven active state:** Automatically highlight the active box based on the horizontal scroll position.
- **Scroll position preservation:** Maintain the current scroll position when the number of boxes changes.
- **Sticky-end scrolling:** Remain at the end of the container when the box count changes while scrolled to the end.
- **Input validation:** Accept only integer values within the supported range.
- **Hover animations:** Smooth scaling transitions without affecting surrounding elements.
- **Responsive layout:** Adapt the scrollable container to different viewport sizes.
- **Number formatting:** Display large Fibonacci numbers with thousand separators.
- **Custom scrollbar:** Provide a consistent horizontal scrollbar appearance where supported.

## Tech Stack

| Technology | Purpose |
|---|---|
| React | Component-based UI development |
| TypeScript | Static typing and type safety |
| Vite | Development server and build tooling |
| Tailwind CSS | Styling and responsive layout |
| Pointer Events API | Mouse drag interactions |
| ResizeObserver API | Container resize detection |
| ESLint | Code quality and consistency |

## Getting Started

### Prerequisites

Make sure Node.js and npm are installed on your machine and that your Node.js version is compatible with Vite.

### Installation

Clone the repository and navigate to the project directory.

Install the project dependencies:

```bash
npm install
```

### Development

Start the development server:

```bash
npm run dev
```

Open the application in your browser:

```text
http://localhost:5173
```

### Production Build

Generate an optimized production build:

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

### Linting

Run ESLint to check the codebase:

```bash
npm run lint
```

## Project Structure

```text
fibonacci-boxes/
├── public/
├── src/
│   ├── components/
│   │   ├── BoxCountInput.tsx
│   │   ├── FibonacciBox.tsx
│   │   └── FibonacciBoxes.tsx
│   ├── hooks/
│   │   ├── useDragScroll.ts
│   │   ├── useScrollPosition.ts
│   ├── utils/
│   │   └── fibonacci.ts
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── eslint.config.js
├── index.html
├── package.json
├── tsconfig.json
├── vite.config.ts
└── README.md
```

## Component Architecture

The application follows a component-based architecture with clearly separated responsibilities.

### `FibonacciBoxes`

The main container component responsible for:

- Managing application state.
- Validating the number of boxes.
- Rendering the Fibonacci sequence.
- Handling pointer interactions.
- Managing horizontal scrolling.
- Calculating the active box.
- Preserving scroll position after count changes.
- Responding to container resizing.

### `FibonacciBox`

A reusable presentational component responsible for:

- Displaying individual Fibonacci numbers.
- Applying active and inactive styles.
- Handling hover animations through CSS.
- Formatting large numbers.

The component receives its value and active state through props and does not maintain independent state.

### `BoxCountInput`

A controlled input component responsible for displaying the current input value and communicating input changes to its parent.

### `generateFibonacci`

A pure utility function responsible for generating the Fibonacci sequence independently of the UI.

## Implementation Details

### Fibonacci Sequence Generation

The Fibonacci sequence is generated using an iterative algorithm, where each number is the sum of the previous two numbers.

```typescript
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
```

The iterative approach avoids redundant recursive calculations.

| Complexity | Value |
|---|---|
| Time complexity | O(n) |
| Space complexity | O(n) |
| Auxiliary space complexity | O(1) |


## Author

Hasti Tavassoli

Developed as a frontend technical interview assignment.
