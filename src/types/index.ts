export type AppPhase =
  | 'landing'
  | 'writing'
  | 'sealing'
  | 'launching'
  | 'countdown'
  | 'returning'
  | 'opening'

export interface CapsuleData {
  recipientEmail: string
  letterContent: string
  openDate: Date | null
  sealedAt: Date | null
}
