export type Activity = {
  id: number; emoji: string; title: string; desc: string; steps: string[]; materials: string[]
  learn?: string; keep?: string; time: string; level: string; people: string; kid7: string; kid11: string; joint: string; alt: string
}
export type Memory = { text: string; photos: string[] }
export type State = {
  done: Record<number, boolean>; started: Record<number, boolean>; unlocked: number[]
  memories: Record<number, Memory>; custom: Record<number, Partial<Activity>>; extras: Activity[]
  pin: string; team: string; year: number; pack: string
}
