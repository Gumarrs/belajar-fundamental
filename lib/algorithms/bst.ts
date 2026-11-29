export interface BstNode { value: number; left?: BstNode; right?: BstNode }

export function bstInsert(root: BstNode | undefined, value: number): BstNode {
  if (!root) return { value }
  if (value < root.value) return { ...root, left: bstInsert(root.left, value) }
  if (value > root.value) return { ...root, right: bstInsert(root.right, value) }
  return root
}

export function bstRemove(root: BstNode | undefined, value: number): BstNode | undefined {
  if (!root) return undefined
  if (value < root.value) return { ...root, left: bstRemove(root.left, value) }
  if (value > root.value) return { ...root, right: bstRemove(root.right, value) }
  if (!root.left) return root.right
  if (!root.right) return root.left
  let succ = root.right
  while (succ.left) succ = succ.left
  return { value: succ.value, left: root.left, right: bstRemove(root.right, succ.value) }
}

/** Nilai yang dilewati saat mencari. */
export function bstPath(root: BstNode | undefined, value: number): number[] {
  const path: number[] = []
  while (root) {
    path.push(root.value)
    if (value === root.value) break
    root = value < root.value ? root.left : root.right
  }
  return path
}

export interface PlacedNode { value: number; x: number; y: number; parent?: { x: number; y: number } }

/** x = urutan inorder, y = kedalaman. */
export function bstLayout(root: BstNode | undefined): PlacedNode[] {
  const out: PlacedNode[] = []
  let order = 0
  const walk = (node: BstNode | undefined, depth: number): PlacedNode | undefined => {
    if (!node) return
    const left = walk(node.left, depth + 1)
    const placed: PlacedNode = { value: node.value, x: order++, y: depth }
    out.push(placed)
    const right = walk(node.right, depth + 1)
    for (const child of [left, right]) if (child) child.parent = placed
    return placed
  }
  walk(root, 0)
  return out
}
