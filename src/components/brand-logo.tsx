import { cn } from '@/lib/utils';

export function BrandLogo({ className }: { className?: string }) {
  return (
    <div className={cn('flex size-11 shrink-0 items-center justify-center overflow-hidden rounded-xl', className)}>
      <img src='/logo.png' alt='蝴蝶加速' className='size-full object-cover' />
    </div>
  )
}
