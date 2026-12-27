import clsx from 'clsx'
import { CalloutProps } from './Callout.types'
import { cn } from '@utils/cn'

/** A warning callout that displays information to the user. */
const Callout = (props: CalloutProps) => {
  const { children, className } = props

  return (
    <blockquote
      className={cn(
        clsx(
          'bg-callout-warning-bg border-callout-warning-border max-w-full',
          'rounded-r-lg border-l-5 text-base font-normal',
        ),
        className,
      )}
    >
      <div className='p-4 text-left leading-normal'>{children}</div>
    </blockquote>
  )
}

export default Callout
