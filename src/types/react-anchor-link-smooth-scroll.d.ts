declare module 'react-anchor-link-smooth-scroll' {
  import { ReactNode } from 'react'
  
  interface AnchorLinkProps {
    href: string
    className?: string
    offset?: string | number
    onClick?: () => void
    children?: ReactNode
  }
  
  const AnchorLink: React.FC<AnchorLinkProps>
  export default AnchorLink
}
