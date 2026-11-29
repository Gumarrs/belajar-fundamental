export function slugify(title: string): string {
  return title.toLowerCase().replace(/!/g, ' factorial').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')
}
