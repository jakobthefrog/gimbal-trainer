/** How sure we are about a piece of content. Never show 'unverified' as plain fact. */
export type Status = 'confirmed' | 'starting' | 'unverified'

export type Fact = { text: string; status: Status; source?: string }

export type Setting = { label: string; value: string; note?: string; status: Status; source?: string }

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced'

/** 'shot' plays the lesson's own animation from ShotAnimation. */
export type Demo = 'shot' | 'axes' | 'locks' | 'balance-tilt' | 'balance-roll' | 'balance-pan'
  | 'mode-PF' | 'mode-PTF' | 'mode-POV' | 'mode-S' | 'mode-custom' | 'mode-all' | 'inception'

export type Lesson = {
  id: string
  /** One sentence: what the viewer sees when it works. */
  endResult: string
  /** A detailed picture of the result, when the chapter picture is too simple. */
  resultPic?: string
  /** `pic` names a drawing in components/art. */
  when: { title: string; pic: string }[]
  uses: string[]
  mode: { name: string; short: string; why: Fact }
  /** Two to four words, then the detail. */
  setup: (Fact & { title: string })[]
  settings: Setting[]
  /** Heading for the settings, when the lesson is not about the R5. */
  device?: 'Phone'
  /** 3 to 5 steps. */
  steps: { title: string; text: string; pic: string; source?: string }[]
  /** For shots only. Exactly three, short enough for the one-screen shot card. */
  keySteps?: [string, string, string]
  mistakes: { sign: string; fix: string; pic: string; source?: string }[]
  practice: { task: string; pass: string[] }
  /** The moving or hands-on picture above the steps. */
  demo?: Demo
  /** Photos still needed from Jakob before a fact can be shown. */
  photoNeeded?: string
  /** Where in the app to use this next. */
  link?: { label: string; href: string }
  /** Bundled stock clip in /public/media. Leave out until its licence is in media/CREDITS.md. */
  clip?: string
  badge: string
}

/** `short` is the card title, when the full title is too long for a third of the screen. */
export type Chapter = { id: string; title: string; short?: string; shot?: boolean }

export type Section = { id: string; nav: string; title: string; summary: string; difficulty?: Difficulty; chapters: Chapter[] }
