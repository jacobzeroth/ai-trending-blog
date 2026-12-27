export interface Guide {
  /** Steps using only free tools / free tiers ("without money"). */
  free: string[];
  /** Steps using paid / pro tools ("with money"). */
  paid: string[];
  /** Tool keys from src/lib/tools.ts used to make the video. */
  tools: string[];
}
