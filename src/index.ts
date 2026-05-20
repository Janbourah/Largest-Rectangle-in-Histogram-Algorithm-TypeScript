function largestRectangleArea(heights: number[]): number {
  let maxArea = 0;
  // The stack will store the *indices* of the histogram bars,
  // keeping them in strictly increasing order of their heights.
  const stack: number[] = [];

  for (let i = 0; i < heights.length; i++) {
    // If we find a bar that is shorter than the bar at the top of our stack,
    // it means the taller bar cannot extend any further to the right.
    // We must pop it and calculate its maximum possible area.
    // Using a local variable for the top index
    // strict null-checks.
    while (stack.length > 0) {
      // Using non-null assertion because stack.length > 0 guarantees an element exists
      const topIndex = stack[stack.length - 1]!;
      // heights[i] is asserted non-null
      const currentHeight = heights[i]!;
      if (currentHeight >= heights[topIndex]!) break;
      // The height of the rectangle is the bar we just popped
      const poppedIndex = stack.pop()!;
      const height = heights[poppedIndex]!;

      // The width is the distance between the current index (i)
      // and the index of the previous shortest bar still in the stack.
      // Determine the previous index safely to avoid 'undefined' access
      const prevIndex = stack.length === 0 ? -1 : stack[stack.length - 1]!;
      const width = stack.length === 0 ? i : i - prevIndex - 1;

      maxArea = Math.max(maxArea, height * width);
    }
    // Push the current index onto the stack
    stack.push(i);
  }

  // After evaluating all bars, there might still be bars left in the stack.
  // These bars can extend all the way to the right edge of the histogram.
  while (stack.length > 0) {
    const poppedIndex = stack.pop()!;
    const height = heights[poppedIndex]!;
    const prevIndex = stack.length === 0 ? -1 : stack[stack.length - 1]!;
    const width =
      stack.length === 0 ? heights.length : heights.length - prevIndex - 1;
    maxArea = Math.max(maxArea, height * width);
  }

  return maxArea;
}

// Example
const histogram = [6, 2, 5, 4, 5, 1, 6];
const result = largestRectangleArea(histogram);
console.log(`The largest rectangular area is: ${result}`);
// Expected Output: The largest rectangular area is: 12
