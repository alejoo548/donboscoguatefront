/**
 * Shared Social Network Configuration
 * 
 * This ensures that the Footer and Contact page (and any future places)
 * use the exact same icon + background color for each social network
 * published in Strapi.
 */

import {
  FacebookIcon,
  InstagramIcon,
  XIcon,
  TikTokIcon,
  YouTubeIcon,
  LinkIcon,
} from "../../components/icons"
import type { ComponentType, SVGProps } from "react"

export interface SocialConfig {
  Icon: ComponentType<SVGProps<SVGSVGElement>>
  bg: string
  label?: string
}

export function getSocialConfig(name: string): SocialConfig {
  const key = name.toLowerCase()

  if (key.includes("facebook"))
    return { Icon: FacebookIcon, bg: "bg-[#1877f2]" }

  if (key.includes("instagram"))
    return { Icon: InstagramIcon, bg: "bg-gradient-to-r from-[#f56040] via-[#c13584] to-[#833ab4]" }

  if (key.includes("x (twitter)") || key === "x" || key.includes("twitter"))
    return { Icon: XIcon, bg: "bg-[#000000]" }

  if (key.includes("tiktok"))
    return { Icon: TikTokIcon, bg: "bg-[#010101]" }

  if (key.includes("youtube"))
    return { Icon: YouTubeIcon, bg: "bg-[#ff0000]" }

  return { Icon: LinkIcon, bg: "bg-[#6b7280]" }
}

export type SocialLink = {
  name: string
  url: string
}
