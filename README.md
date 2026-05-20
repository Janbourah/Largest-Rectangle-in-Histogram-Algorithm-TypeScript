# Largest-Rectangle-in-Histogram-Algorithm-TypeScript

finding the largest contiguous rectangular area within a histogram.

# Algorithmic Intuition

The core concept is that every maximal rectangle is bottlenecked by the shortest bar it contains. If we want to find the largest area, we can iterate through every single bar and ask: "If this specific bar is the shortest bar in my rectangle, how far to the left and right can I stretch?"
To do this efficiently in a single pass, we use a Monotonic Increasing Stack.

- We store the indices of the bars in a stack.
- We only push to the stack if the current bar is taller than or equal to the bar at the top of the stack.
- The moment we encounter a shorter bar, it acts as a "right boundary." It forces us to resolve the taller bars in our stack because they can no longer expand to the right.

# Code Walkthrough

1. Initialization

```
let maxArea = 0;
const stack: number[] = [];
```

We initialize maxArea to keep track of our best result. The stack will hold the indices of the histogram bars. Storing indices (instead of the heights themselves) is crucial because it allows us to calculate the width of the rectangles.

2. The Main Iteration & Popping Logic

```
for (let i = 0; i < heights.length; i++) {
    while (stack.length > 0 && heights[i] < heights[stack[stack.length - 1]]) {
        const height = heights[stack.pop()!];
        const width = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
        maxArea = Math.max(maxArea, height * width);
    }
    stack.push(i);
}
```

As we loop through the array, we check if the current bar heights[i] is shorter than the bar at the top of the stack.

- If it is shorter, the taller bar on the stack is trapped. It cannot expand further right.
- We pop that trapped bar off the stack. Its height is now fixed.
- Calculating Width: This is the most brilliant part of the algorithm. Because the stack is strictly increasing, the element currently at the top of the stack (after our pop) is the first bar to the left that is shorter than our popped bar. Therefore, our width spans from that left boundary to our current index i.
- If the stack is completely empty after popping, it means this popped bar was the shortest bar seen so far, meaning it stretches all the way to index 0 (width = i).

3. Cleaning Up the Stack

```
while (stack.length > 0) {
    const height = heights[stack.pop()!];
    const width = stack.length === 0 ? heights.length : heights.length - stack[stack.length - 1] - 1;
    maxArea = Math.max(maxArea, height * width);
}
```

After the main loop finishes, there may still be bars in the stack. These are bars that never encountered a shorter bar to their right. This means they can stretch all the way to the end of the histogram. We pop them one by one, using heights.length as their right boundary, and update the maxArea accordingly.

# Complexity Analysis

- Time Complexity: $O(N)$ where $N$ is the number of bars. Even though there is a while loop inside the for loop, every index is pushed onto the stack exactly once and popped exactly once.
- Space Complexity: $O(N)$ in the worst-case scenario (e.g., a completely sorted ascending array) where all indices are pushed onto the stack.
