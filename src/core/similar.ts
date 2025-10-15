import { editDistance } from './distance.ts';

/**
 * Suggests similar words based on edit distance and similarity threshold
 *
 * @param word - The word to find suggestions for.
 * @param candidates - The list of candidate words.
 * @param options - Configuration options.
 * @param options.maxDistance - The maximum edit distance to consider (default: 3).
 * @returns A string with a suggestion message or an empty string if no suggestions.
 */
export function suggestSimilar(
  word: string,
  candidates: string[],
  options: { maxDistance?: number } = {}
): string {
  if (!candidates?.length) return '';

  // Remove duplicates
  const uniqueCandidates = Array.from(new Set(candidates));

  const searchingOptions = word.startsWith('--');
  const processedWord = searchingOptions ? word.slice(2) : word;
  const processedCandidates = searchingOptions
    ? uniqueCandidates.map((c) => c.slice(2))
    : uniqueCandidates;

  const maxAllowedDistance = options.maxDistance ?? 3;
  const minSimilarity = 0.4;
  let bestDistance = Infinity; // Track actual best distance found
  const similar: string[] = [];

  processedCandidates.forEach((candidate) => {
    if (candidate.length <= 1) return;

    const distance = editDistance(processedWord, candidate, options);
    const length = Math.max(processedWord.length, candidate.length);
    const similarity = (length - distance) / length;

    if (similarity > minSimilarity && distance <= maxAllowedDistance) {
      if (distance < bestDistance) {
        bestDistance = distance;
        similar.length = 0; // Clear previous matches
        similar.push(candidate);
      } else if (distance === bestDistance) {
        similar.push(candidate);
      }
    }
  });

  similar.sort((a, b) => a.localeCompare(b));

  const finalSuggestions = searchingOptions
    ? similar.map((candidate) => `--${candidate}`)
    : similar;

  if (finalSuggestions.length > 1) {
    return `\n(Did you mean one of ${finalSuggestions.join(', ')}?)`;
  }
  if (finalSuggestions.length === 1) {
    return `\n(Did you mean ${finalSuggestions[0]}?)`;
  }
  return '';
}
