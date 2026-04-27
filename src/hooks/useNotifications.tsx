import { useState } from "react"
import { pseudoUniqueId } from "../utils"
import { DEFAULT_NOTIFICATION_TIMEOUT_IN_SECONDS, NOTIFICATION_LIMIT } from "../config"

export type Notification = {
  id : string
  message : string
  description? : string
  timeout? : number
}

export default function useNotifications() {
  const [notifications, setNotifications] = useState<Notification[]>([])

  const send = (payload : Omit<Notification, "id">) => setNotifications((prev) => {
    const notification : Notification = {
      id: pseudoUniqueId(),
      ...payload
    }

    const updatedNotifications = [...prev, notification]

    if (notification.timeout !== 0) {
      setTimeout(() => setNotifications((prev) => (
        prev.filter((prevNotification) => prevNotification.id !== notification.id)
      )), (notification.timeout ?? DEFAULT_NOTIFICATION_TIMEOUT_IN_SECONDS) * 1000)
    }

    if (prev.length === NOTIFICATION_LIMIT) return updatedNotifications.slice(1)

    return updatedNotifications
  })

  const clearAll = () => setNotifications([])
  
  return { 
    notifications, 
    actions: {
      send, 
      clearAll
    }
  }
}