import { type ReactNode } from 'react'
import styles from './Button.module.css'
import { joinClasses } from '../../utils'

export type ButtonProps = {
  children : ReactNode
  onPress? : () => void
  variant? : "flat" | "elevated"
  size? : "sm" | "md" | "lg"
  isDisabled? : boolean
}

function Button({ 
  children, 
  variant = "flat", 
  // ToDo: Implement button sizes
  // @ts-ignore
  size = "md",
  isDisabled = false,
  onPress 
} : ButtonProps) {
  return (
    <button 
      className={joinClasses(
        styles.button,
        variant === "elevated" && styles.elevated
        // styles.md
      )}
      onClick={onPress}
      
      disabled={isDisabled}
    >
      {children}
    </button>
  )
}

export default Button