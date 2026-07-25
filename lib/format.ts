/** Format a number as Indonesian Rupiah, e.g. 250000 -> "Rp250.000". */
export function formatIDR(n: number): string {
  return "Rp" + n.toLocaleString("id-ID");
}
