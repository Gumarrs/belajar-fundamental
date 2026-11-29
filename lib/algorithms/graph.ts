export type Graph = Record<number, number[]>

/** Urutan kunjungan BFS atau DFS dari start. */
export function traverse(graph: Graph, start: number, mode: 'bfs' | 'dfs'): number[] {
  if (!(start in graph)) return []
  const seen = new Set<number>()
  const bag = [start]
  const order: number[] = []
  while (bag.length) {
    const node = mode === 'bfs' ? bag.shift()! : bag.pop()!
    if (seen.has(node)) continue
    seen.add(node)
    order.push(node)
    const next = [...graph[node]!].sort((a, b) => (mode === 'bfs' ? a - b : b - a))
    for (const n of next) if (!seen.has(n)) bag.push(n)
  }
  return order
}
