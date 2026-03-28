
import type { Metadata, ResolvingMetadata, ResolvingViewport, Viewport } from "next"
import type React from "react"

// Types for Page Components
export type AppPageProps = {
  params: Promise<Record<string, string | string[] | undefined>>
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
}

export type AppPageConfig = {
  default: (props: AppPageProps) => React.ReactNode | Promise<React.ReactNode>
  generateMetadata?: (
    props: AppPageProps,
    parent: ResolvingMetadata
  ) => Promise<Metadata> | Metadata
  generateViewport?: (
    props: AppPageProps,
    parent: ResolvingViewport
  ) => Promise<Viewport> | Viewport
  metadata?: Metadata
  viewport?: Viewport
}

// Types for Layout Components
export type LayoutProps = {
  children: React.ReactNode
  params: Promise<Record<string, string | string[] | undefined>>
}

export type LayoutConfig = {
  default: (props: LayoutProps) => React.ReactNode | Promise<React.ReactNode>
  metadata?: Metadata
  viewport?: Viewport
}

// Validation logic (Example for Root Layout)
// {
//   const handler = {} as typeof import("../src/app/layout")
//   type __Check = LayoutConfig & typeof handler
// }
