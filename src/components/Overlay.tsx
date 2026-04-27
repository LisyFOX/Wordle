import Button from './common/Button'
import type { GameState } from '../hooks/useGame'
import type { Notification } from '../hooks/useNotifications'

export type OverlayProps = {
  notifications : Notification[]
  gameState : GameState
  onGameRestartPress : () => void
}

function Overlay({ notifications, gameState, onGameRestartPress } : OverlayProps) {
  return (
    <div className="overlay">
      {notifications.map((notification) => (
        <div
          key={notification.id}
          className="notification"
        >
          {notification.message}
          {notification.description && 
            <span className="notification__description uppercase">{notification.description}</span>
          }
        </div>
      ))}
      {gameState !== "started" && <Button variant="elevated" onPress={onGameRestartPress}>New game</Button>}
    </div>
  )
}

export default Overlay