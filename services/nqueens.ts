
/**
 * Solves the N-Queens problem for a given board size N.
 * This implementation uses a backtracking algorithm to find one valid solution.
 * 
 * @param n The size of the chessboard (N x N).
 * @returns An array representing the column position of the queen for each row (0-indexed),
 *          or null if no solution is found (though for N>=4, a solution always exists).
 */
export const solveNQueens = (n: number): number[] | null => {
    // The result array will store the column index for each row.
    // e.g., result[row] = col
    const result: number[] = [];

    // Main backtracking function
    const solve = (row: number, currentSolution: number[]): boolean => {
        // Base case: If all queens are placed (we've reached the row after the last one),
        // we have found a valid solution.
        if (row === n) {
            result.push(...currentSolution);
            return true;
        }

        // Try placing a queen in each column of the current row.
        for (let col = 0; col < n; col++) {
            // Check if placing a queen at (row, col) is safe.
            if (isSafe(row, col, currentSolution)) {
                // If it's safe, place the queen and move to the next row.
                currentSolution.push(col);

                // Recurse to the next row. If the recursive call returns true,
                // it means a solution was found, so we can propagate true up the call stack.
                if (solve(row + 1, currentSolution)) {
                    return true;
                }

                // Backtrack: If placing the queen at (row, col) didn't lead to a solution,
                // remove it and try the next column.
                currentSolution.pop();
            }
        }

        // If no column in the current row leads to a solution, return false.
        return false;
    };
    
    // Check if it's safe to place a queen at board[row][col].
    // We only need to check columns and diagonals in previous rows,
    // as we are placing queens one row at a time.
    const isSafe = (row: number, col: number, currentSolution: number[]): boolean => {
        for (let r = 0; r < row; r++) {
            const c = currentSolution[r];
            // Check if there's a queen in the same column.
            if (c === col) {
                return false;
            }
            // Check if there's a queen in the same diagonal.
            // abs(row1 - row2) === abs(col1 - col2)
            if (Math.abs(r - row) === Math.abs(c - col)) {
                return false;
            }
        }
        return true;
    };

    solve(0, []);
    
    // Randomize the starting point to get different solutions on each run
    // This isn't a true random solution finder but shuffles the first valid one found.
    const shuffledResult = shuffleArray(result);
    return shuffledResult.length > 0 ? shuffledResult : null;
};

/**
 * Shuffles an array in place using the Fisher-Yates (aka Knuth) Shuffle.
 * This helps in getting a different visual solution each time the user generates a board.
 * @param array The array to shuffle.
 * @returns The shuffled array.
 */
function shuffleArray<T,>(array: T[]): T[] {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}
