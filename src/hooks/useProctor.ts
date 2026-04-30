"use client"

import { useEffect, useRef } from "react"
import { EventType } from "@prisma/client"

export function useProctor(attemptId: string) {
  const isProd = process.env.NODE_ENV === "production"
  
  // Throttle events to avoid spam
  const lastEventTime = useRef<{ [key: string]: number }>({})

  useEffect(() => {
    if (!attemptId) return

    const logEvent = async (type: EventType, metadata: any = {}) => {
      const now = Date.now()
      const last = lastEventTime.current[type] || 0
      
      // Throttle specific events (e.g., don't log rapid consecutive copy/pastes)
      if (now - last < 2000) return 
      
      lastEventTime.current[type] = now

      try {
        await fetch("/api/proctor", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ attemptId, type, metadata }),
          // keepalive: true ensures the request fires even if page unloads
          keepalive: true
        })
      } catch (err) {
        console.error("Failed to log proctor event", err)
      }
    }

    // 1. Visibility Change (Tab Switching)
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        logEvent("TAB_HIDDEN", { time: Date.now() })
      } else {
        logEvent("TAB_VISIBLE", { time: Date.now() })
      }
    }

    // 2. Fullscreen Change
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        logEvent("FULLSCREEN_EXIT")
      }
    }

    // 3. Copy / Paste
    const handleCopy = () => logEvent("COPY_ATTEMPT")
    const handlePaste = () => logEvent("PASTE_ATTEMPT")
    
    // 4. Right Click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      logEvent("RIGHT_CLICK")
    }

    // Attach listeners
    document.addEventListener("visibilitychange", handleVisibilityChange)
    document.addEventListener("fullscreenchange", handleFullscreenChange)
    document.addEventListener("copy", handleCopy)
    document.addEventListener("paste", handlePaste)
    document.addEventListener("contextmenu", handleContextMenu)

    // Force Fullscreen on mount (requires user interaction, so we typically do this on a start button click, but we can try here or warn)
    const requestFullscreen = async () => {
      try {
        if (!document.fullscreenElement) {
          await document.documentElement.requestFullscreen()
        }
      } catch (err) {
        console.log("Could not enter fullscreen automatically")
      }
    }
    
    // Attempt fullscreen slightly after mount
    setTimeout(requestFullscreen, 1000)

    // Cleanup
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
      document.removeEventListener("copy", handleCopy)
      document.removeEventListener("paste", handlePaste)
      document.removeEventListener("contextmenu", handleContextMenu)
    }
  }, [attemptId])
}
