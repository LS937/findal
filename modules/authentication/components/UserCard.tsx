"use client"
import { Avatar, AvatarBadge, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { HoverCard, HoverCardContent, HoverCardTrigger } from '@/components/ui/hover-card';
import { Spinner } from '@/components/ui/spinner';
import { signOut } from '@/lib/auth-client';
import { useRouter } from 'next/navigation';
import { useState } from 'react';


function UserCard({ user }: { user: any }) {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);
     const handleLogout = async () => {
         await signOut({
             fetchOptions: {
                 onSuccess: () => {
                     router.push("/sign-in");
                     setIsLoading(true);
               }
           }
       });
    };
    
    if (isLoading) {
        return <div className='w-full min-h-screen flex items-center justify-center'>
            <Spinner className='size-6'/>
        </div>
    }
    
  return (
    <div className="flex items-center justify-center">
      <div>
        <HoverCard>
          <HoverCardTrigger>
            <Avatar>
              <AvatarImage src={user.image} alt={"user-image"} />
              <AvatarBadge className="bg-green-600 dark:bg-green-800" />
            </Avatar>
          </HoverCardTrigger>
          <HoverCardContent>
            <div className="flex flex-col gap-2 w-64">
              <h3 className="text-sm font-semibold">{user.name}</h3>
              <h3 className="text-sm font-semibold italic">{user.email}</h3>
              <div>
                <Button variant={"destructive"} size={"sm"} onClick={handleLogout} className='py-4 py-2'>
                  Logout
                </Button>
              </div>
            </div>
          </HoverCardContent>
        </HoverCard>
      </div>
    </div>
  );
}

export default UserCard