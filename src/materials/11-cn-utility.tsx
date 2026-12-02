
import { cn } from 'cn';
import { useState } from 'react';

interface StatusBadgeProps {
  isActive: boolean;
  className?: string;
}

function StatusBadge({ isActive, className }: StatusBadgeProps) {
  return (
    <span
      className={cn(
        'rounded-full px-3 py-1 text-white',
        isActive ? 'bg-green-700' : 'bg-red-500',
        className
      )}
    >
      {isActive ? 'Active' : 'Inactive'}
    </span>
  );
}



export default function CnUtility() {



 const [isActive, setIsactive] = useState<boolean>(true)



  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">11. cn() Utility</h2>

      <div className="flex flex-wrap items-center gap-3 rounded-lg border p-4">
        <span> Default:</span>
        <StatusBadge isActive={isActive} />
        <span>Override:</span>
        <StatusBadge isActive={isActive} className='bg-blue-600' />
      </div>
    </div>
  );
}
