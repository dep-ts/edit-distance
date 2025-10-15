/**
 * Calculates Damerau-Levenshtein edit distance between two strings
 * Includes insertions, deletions, substitutions, and adjacent transpositions
 *
 * @param source - The source string to compare from
 * @param target - The target string to compare to
 * @param options - Configuration options
 * @param options.maxDistance - Early return threshold based on length difference
 * @returns The minimum number of operations to transform source to target
 */
export const editDistance = (
  source: string,
  target: string,
  options: { maxDistance?: number } = {}
): number => {
  const maxDist = options.maxDistance ?? 3;

  // Early return for obvious mismatches
  if (Math.abs(source.length - target.length) > maxDist) {
    return Math.max(source.length, target.length);
  }

  // Streamlined matrix initialization
  const matrix: number[][] = Array(source.length + 1)
    .fill(null)
    .map((_, i) => [i]);

  matrix[0] = Array(target.length + 1)
    .fill(null)
    .map((_, j) => j);

  // Main algorithm (unchanged - already minimal)
  for (let j = 1; j <= target.length; j++) {
    for (let i = 1; i <= source.length; i++) {
      const cost = source[i - 1] === target[j - 1] ? 0 : 1;

      matrix[i][j] = Math.min(
        matrix[i - 1][j] + 1, // deletion
        matrix[i][j - 1] + 1, // insertion
        matrix[i - 1][j - 1] + cost // substitution
      );

      // Transposition (Damerau extension)
      if (
        i > 1 &&
        j > 1 &&
        source[i - 1] === target[j - 2] &&
        source[i - 2] === target[j - 1]
      ) {
        matrix[i][j] = Math.min(matrix[i][j], matrix[i - 2][j - 2] + 1);
      }
    }
  }

  return matrix[source.length][target.length];
};
