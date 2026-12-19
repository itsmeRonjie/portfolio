export type Project = {
  title: string
  description: string
  bullets: string[]
  tags: string[]
  accent: string
  githubOrg?: string
  link?: string
  linkLabel?: string
  previewImage?: string
  previewAlt?: string
  isPlaceholder?: boolean
  professional?: {
    role: string
    publisher: string
  }
  /** Shown as a full case study with a device the 3D stage docks into. */
  featured?: {
    slot: string
    device: 'android' | 'ios'
    platforms: string
    /** Short feature callouts floated around the device (taken from the app's own site). */
    highlights: string[]
    /** Google Play package id: shows the live rating and downloads when the listing is public. */
    playStoreId?: string
  }
}

export const projects: Project[] = [
  {
    title: 'DinkBoard',
    description: 'A pickleball scoreboard for keeping score courtside, recovering an interrupted match, and sharing a read-only score nearby.',
    bullets: [
      'Role: Built the native Android and iOS scoring flows and the watchOS scoring companion.',
      'Decision: Both phone apps keep a local rally history so players can resume a match or undo the last point. The phone owns the score; the watch sends scoring actions and displays the result.',
      'Outcome: Players can resume a match without an account. Nearby spectators can follow the host score without changing it.'
    ],
    tags: ['Android', 'iOS', 'SwiftUI', 'Jetpack Compose'],
    accent: 'from-[#8bca1e]/30 via-[#ff7a2e]/14 to-transparent',
    link: 'https://dinkboard.ronjiemanon.com',
    linkLabel: 'Open app site',
    previewImage: '/apps/dinkboard/dinkboard-app-icon.svg',
    featured: {
      slot: 'work.dinkboard',
      device: 'ios',
      platforms: 'Android · iOS · watchOS',
      highlights: ['Singles & doubles', 'Rally scoring', 'Nearby sync', 'Apple Watch'],
      playStoreId: 'itsme.ronjie.dinkboardapp'
    },
    previewAlt: 'DinkBoard app icon'
  },
  {
    title: 'Money Manager: Expense Tracker',
    description: 'An Android personal finance app for tracking expenses and planning around budgets, bills, and savings goals.',
    bullets: [
      'Role: Built the native Android app in Kotlin and Jetpack Compose, including transaction tracking and financial reports.',
      'Decision: Keep finance data on the device by default. Recording expenses, reviewing reports, and planning budgets do not depend on a connection.',
      'Outcome: People can manage day-to-day spending offline instead of waiting for a sync.'
    ],
    tags: ['Android', 'Kotlin', 'Jetpack Compose'],
    accent: 'from-[#31dbc2]/28 via-[#2d7067]/12 to-transparent',
    link: 'https://moneymanager.ronjiemanon.com',
    linkLabel: 'Open app site',
    previewImage: '/apps/money-manager/screen-home-latest.png',
    featured: {
      slot: 'work.money-manager',
      device: 'android',
      platforms: 'Android · Google Play',
      highlights: ['Offline-first', 'Budgets & bills', 'Reports', 'Savings goals'],
      playStoreId: 'itsme.ronjie.moneymanager'
    },
    previewAlt: 'Money Manager home dashboard screenshot'
  },
  {
    title: 'Clock Me: Calendar & Tracking',
    description: 'A calendar and time tracker for iPhone and iPad. Start tracking from a calendar event and compare planned time with actual time spent.',
    bullets: [],
    tags: ['iOS', 'iPadOS'],
    accent: 'from-accent-2/25 via-[#7567e6]/15 to-transparent',
    professional: { role: 'Main Developer', publisher: 'Vauldex, Inc.' },
    link: 'https://apps.apple.com/us/app/clock-me-calendar-tracking/id6473386906',
    linkLabel: 'View on the App Store',
    previewImage: '/apps/clock-me/app-icon.jpg',
    previewAlt: 'Clock Me app icon'
  },
  {
    title: 'Android Dev Studio Repositories',
    description: 'Repository collection for Android work built with Kotlin and Jetpack Compose.',
    bullets: [
      'Problem: Build reliable Android experiences with modern UI and architecture.',
      'Solution: MVVM + Clean Architecture, Compose UI, and REST-driven data flows.',
      'Result: Production-ready features with reusable components.'
    ],
    tags: ['Android', 'Kotlin', 'Jetpack Compose'],
    accent: 'from-accent/30 via-accent/12 to-transparent',
    githubOrg: 'android-dev-studio',
    link: 'https://github.com/orgs/android-dev-studio/repositories',
    linkLabel: 'View GitHub org'
  },
  {
    title: 'iOS Dev Studio Repositories',
    description: 'Repository collection for iOS work built with Swift and SwiftUI.',
    bullets: [
      'Problem: Deliver smooth iOS experiences with clear UX and performance.',
      'Solution: SwiftUI + MVVM, Clean Architecture, and REST integrations.',
      'Result: Production-ready features with reusable components.'
    ],
    tags: ['iOS', 'Swift', 'SwiftUI'],
    accent: 'from-accent-2/30 via-accent-2/12 to-transparent',
    githubOrg: 'ios-dev-studio',
    link: 'https://github.com/orgs/ios-dev-studio/repositories',
    linkLabel: 'View GitHub org'
  },
  {
    title: 'KMP Dev Studio Repositories',
    description: 'Repository collection for Kotlin Multiplatform work and shared modules.',
    bullets: [
      'Problem: Reduce duplication between Android and iOS feature logic.',
      'Solution: Kotlin Multiplatform shared layers with clean boundaries.',
      'Result: Consistent behavior across platforms with shared modules.'
    ],
    tags: ['KMP', 'Kotlin', 'Multiplatform'],
    accent: 'from-accent/20 via-accent-2/16 to-transparent',
    githubOrg: 'kmp-dev-studio',
    link: 'https://github.com/orgs/kmp-dev-studio/repositories',
    linkLabel: 'View GitHub org'
  }
]
