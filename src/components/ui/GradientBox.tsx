'use client'

import { ReactNode, HTMLAttributes } from 'react'

interface GradientBoxProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'tertiary' | 'rainbow' | 'sunset' | 'ocean' | 'forest' | 'royal'
  direction?: 'top' | 'right' | 'bottom' | 'left' | 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right'
  animated?: boolean
  hoverEffect?: boolean
  glowEffect?: boolean
  borderRadius?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl' | 'full'
  padding?: 'none' | 'sm' | 'md' | 'lg' | 'xl'
  shadow?: 'none' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'
  border?: boolean
  borderWidth?: 'thin' | 'medium' | 'thick'
  className?: string
}

export default function GradientBox({
  children,
  variant = 'primary',
  direction = 'right',
  animated = false,
  hoverEffect = false,
  glowEffect = false,
  borderRadius = 'lg',
  padding = 'md',
  shadow = 'lg',
  border = false,
  borderWidth = 'thin',
  className = '',
  ...props
}: GradientBoxProps) {
  
  // Get gradient variant class
  const getGradientClass = (): string => {
    const variants = {
      primary: 'from-purple-600 via-pink-600 to-red-600',
      secondary: 'from-blue-600 via-cyan-500 to-teal-400',
      tertiary: 'from-green-400 via-emerald-500 to-teal-600',
      rainbow: 'from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500',
      sunset: 'from-orange-500 via-red-500 to-pink-500',
      ocean: 'from-cyan-500 via-blue-500 to-indigo-600',
      forest: 'from-green-600 via-emerald-600 to-teal-700',
      royal: 'from-purple-700 via-pink-600 to-rose-500',
    }
    
    const directionClasses = {
      top: 'bg-gradient-to-t',
      right: 'bg-gradient-to-r',
      bottom: 'bg-gradient-to-b',
      left: 'bg-gradient-to-l',
      'top-left': 'bg-gradient-to-tl',
      'top-right': 'bg-gradient-to-tr',
      'bottom-left': 'bg-gradient-to-bl',
      'bottom-right': 'bg-gradient-to-br',
    }
    
    return `${directionClasses[direction]} ${variants[variant]}`
  }

  // Border radius class
  const getBorderRadiusClass = (): string => {
    const classes = {
      none: 'rounded-none',
      sm: 'rounded-sm',
      md: 'rounded-md',
      lg: 'rounded-lg',
      xl: 'rounded-xl',
      '2xl': 'rounded-2xl',
      full: 'rounded-full',
    }
    return classes[borderRadius]
  }

  // Padding class
  const getPaddingClass = (): string => {
    const classes = {
      none: 'p-0',
      sm: 'p-2 sm:p-3',
      md: 'p-4 sm:p-6',
      lg: 'p-6 sm:p-8',
      xl: 'p-8 sm:p-10',
    }
    return classes[padding]
  }

  // Shadow class
  const getShadowClass = (): string => {
    const classes = {
      none: 'shadow-none',
      sm: 'shadow-sm',
      md: 'shadow-md',
      lg: 'shadow-lg',
      xl: 'shadow-xl',
      '2xl': 'shadow-2xl',
    }
    return classes[shadow]
  }

  // Border class
  const getBorderClass = (): string => {
    if (!border) return ''
    
    const widths = {
      thin: 'border',
      medium: 'border-2',
      thick: 'border-4',
    }
    return `${widths[borderWidth]} border-white/20`
  }

  // Animation class
  const getAnimationClass = (): string => {
    return animated ? 'animate-gradient bg-[length:200%_200%]' : ''
  }

  // Hover effect class
  const getHoverClass = (): string => {
    return hoverEffect ? 'hover:scale-105 hover:shadow-2xl transition-all duration-300 cursor-pointer' : ''
  }

  // Glow effect class
  const getGlowClass = (): string => {
    return glowEffect ? 'relative before:absolute before:inset-0 before:rounded-[inherit] before:bg-gradient-to-r before:from-transparent before:via-white/20 before:to-transparent before:animate-shine before:pointer-events-none' : ''
  }

  // Combine all classes
  const classes = [
    getGradientClass(),
    getBorderRadiusClass(),
    getPaddingClass(),
    getShadowClass(),
    getBorderClass(),
    getAnimationClass(),
    getHoverClass(),
    getGlowClass(),
    className,
  ].filter(Boolean).join(' ')

  return (
    <div className={classes} {...props}>
      {children}
      
      {/* Rainbow decorative pattern */}
      {variant === 'rainbow' && (
        <div 
          className="absolute inset-0 opacity-20 pointer-events-none"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.05'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundRepeat: 'repeat',
          }}
        />
      )}

      {/* Royal decorative elements */}
      {variant === 'royal' && (
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-2 left-2 w-2 h-2 bg-white/20 rounded-full animate-ping" />
          <div 
            className="absolute bottom-2 right-2 w-3 h-3 bg-white/20 rounded-full animate-ping" 
            style={{ animationDelay: '1s' }} 
          />
        </div>
      )}
    </div>
  )
}

// Pre-built components
interface PreBuiltProps extends Omit<GradientBoxProps, 'children'> {
  children: ReactNode
}

export const GradientCard = ({ children, ...props }: PreBuiltProps) => (
  <GradientBox
    variant="primary"
    borderRadius="xl"
    padding="lg"
    shadow="xl"
    hoverEffect
    {...props}
  >
    {children}
  </GradientBox>
)

export const GradientBadge = ({ children, ...props }: PreBuiltProps) => (
  <GradientBox
    variant="secondary"
    borderRadius="full"
    padding="sm"
    shadow="md"
    {...props}
  >
    <span className="text-xs sm:text-sm font-semibold text-white">
      {children}
    </span>
  </GradientBox>
)

export const GradientButton = ({ children, ...props }: PreBuiltProps) => (
  <GradientBox
    variant="primary"
    borderRadius="full"
    padding="md"
    shadow="lg"
    hoverEffect
    animated
    className="cursor-pointer text-center font-semibold text-white transition-all duration-300 hover:scale-105"
    {...props}
  >
    {children}
  </GradientBox>
)

// Fixed GradientDivider - Now provides an empty div as children
export const GradientDivider = (props: Omit<GradientBoxProps, 'children'>) => (
  <GradientBox
    variant="rainbow"
    borderRadius="full"
    padding="none"
    shadow="none"
    className="h-1 w-full"
    {...props}
  >
    <div className="w-full h-full" />
  </GradientBox>
)

// Alternative simpler version of GradientDivider
export const SimpleGradientDivider = (props: Omit<GradientBoxProps, 'children'>) => (
  <div className="h-1 w-full bg-gradient-to-r from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500 rounded-full" {...props as any} />
)

// Gradient text component
interface GradientTextProps {
  children: ReactNode
  variant?: GradientBoxProps['variant']
  direction?: GradientBoxProps['direction']
  className?: string
  as?: 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'div'
}

export const GradientText = ({
  children,
  variant = 'primary',
  direction = 'right',
  className = '',
  as: Component = 'span',
}: GradientTextProps) => {
  
  const getGradientTextClass = (): string => {
    const variants = {
      primary: 'from-purple-600 via-pink-600 to-red-600',
      secondary: 'from-blue-600 via-cyan-500 to-teal-400',
      tertiary: 'from-green-400 via-emerald-500 to-teal-600',
      rainbow: 'from-red-500 via-yellow-500 via-green-500 via-blue-500 to-purple-500',
      sunset: 'from-orange-500 via-red-500 to-pink-500',
      ocean: 'from-cyan-500 via-blue-500 to-indigo-600',
      forest: 'from-green-600 via-emerald-600 to-teal-700',
      royal: 'from-purple-700 via-pink-600 to-rose-500',
    }
    
    const directionClasses = {
      top: 'bg-gradient-to-t',
      right: 'bg-gradient-to-r',
      bottom: 'bg-gradient-to-b',
      left: 'bg-gradient-to-l',
      'top-left': 'bg-gradient-to-tl',
      'top-right': 'bg-gradient-to-tr',
      'bottom-left': 'bg-gradient-to-bl',
      'bottom-right': 'bg-gradient-to-br',
    }
    
    const baseClass = `${directionClasses[direction]} ${variants[variant]} bg-clip-text text-transparent`
    return className ? `${baseClass} ${className}` : baseClass
  }

  return (
    <Component className={getGradientTextClass()}>
      {children}
    </Component>
  )
}

// Overlay component
interface WithOverlayProps {
  children: ReactNode
  overlayColor?: string
  opacity?: number
}

export const WithOverlay = ({ 
  children, 
  overlayColor = 'bg-black', 
  opacity = 0.3 
}: WithOverlayProps) => (
  <div className="relative">
    <div className={`absolute inset-0 ${overlayColor}`} style={{ opacity }} />
    {children}
  </div>
)

// Export all components as a namespace
export const Gradient = {
  Box: GradientBox,
  Card: GradientCard,
  Badge: GradientBadge,
  Button: GradientButton,
  Divider: GradientDivider,
  Text: GradientText,
  WithOverlay: WithOverlay,
}