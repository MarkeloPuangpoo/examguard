"use client"

import { useEffect, useRef } from "react"
import { EventType } from "@prisma/client"
import { toast } from "sonner"

export function useProctor(attemptId: string) {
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
          keepalive: true
        })
      } catch (err) {
        console.error("Failed to log proctor event", err)
      }
    }

    // 1. Visibility Change (Tab Switching)
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        toast.error("ไม่อนุญาตให้สลับหน้าจอหรือเปิดแท็บอื่น!", {
          description: "พฤติกรรมนี้ถูกบันทึกไว้ในระบบแล้ว"
        })
        logEvent("TAB_HIDDEN", { time: Date.now() })
      }
    }

    // 2. Fullscreen Change
    const handleFullscreenChange = () => {
      if (!document.fullscreenElement) {
        toast.warning("กรุณากลับเข้าสู่โหมดเต็มหน้าจอ", {
          description: "หากออกจากโหมดเต็มหน้าจอ ระบบจะบันทึกเป็นความเสี่ยง",
          duration: 10000,
          action: {
            label: "ขยายหน้าจอ",
            onClick: () => document.documentElement.requestFullscreen()
          }
        })
        logEvent("FULLSCREEN_EXIT")
      }
    }

    // 3. Copy / Paste / Cut (Prevent and Log)
    const handleBlockAction = (e: Event, type: EventType, message: string) => {
      e.preventDefault()
      toast.error(message)
      logEvent(type)
    }

    const onCopy = (e: ClipboardEvent) => handleBlockAction(e, "COPY_ATTEMPT", "ไม่อนุญาตให้คัดลอกข้อความ")
    const onPaste = (e: ClipboardEvent) => handleBlockAction(e, "PASTE_ATTEMPT", "ไม่อนุญาตให้วางข้อความ")
    const onCut = (e: ClipboardEvent) => handleBlockAction(e, "COPY_ATTEMPT", "ไม่อนุญาตให้ตัดข้อความ")
    
    // 4. Right Click
    const handleContextMenu = (e: MouseEvent) => {
      e.preventDefault()
      toast.error("ไม่อนุญาตให้ใช้งานคลิกขวา")
      logEvent("RIGHT_CLICK")
    }

    // 5. Detect Developer Tools (Optional but good)
    const handleKeydown = (e: KeyboardEvent) => {
      // Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+U
      if (
        e.key === "F12" || 
        (e.ctrlKey && e.shiftKey && (e.key === "I" || e.key === "J" || e.key === "C")) ||
        (e.ctrlKey && e.key === "u")
      ) {
        e.preventDefault()
        toast.error("ไม่อนุญาตให้ใช้งานเครื่องมือนี้")
      }
    }

    // Attach listeners
    document.addEventListener("visibilitychange", handleVisibilityChange)
    document.addEventListener("fullscreenchange", handleFullscreenChange)
    document.addEventListener("copy", onCopy)
    document.addEventListener("paste", onPaste)
    document.addEventListener("cut", onCut)
    document.addEventListener("contextmenu", handleContextMenu)
    document.addEventListener("keydown", handleKeydown)

    // Initial check for fullscreen
    if (!document.fullscreenElement) {
      setTimeout(() => {
        toast("ระบบคุมสอบต้องการโหมดเต็มหน้าจอ", {
          description: "กรุณากดปุ่มเพื่อเริ่มโหมดเต็มหน้าจอ",
          action: {
            label: "ตกลง",
            onClick: () => document.documentElement.requestFullscreen()
          }
        })
      }, 500)
    }

    // Cleanup
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange)
      document.removeEventListener("fullscreenchange", handleFullscreenChange)
      document.removeEventListener("copy", onCopy)
      document.removeEventListener("paste", onPaste)
      document.removeEventListener("cut", onCut)
      document.removeEventListener("contextmenu", handleContextMenu)
      document.removeEventListener("keydown", handleKeydown)
    }
  }, [attemptId])
}

