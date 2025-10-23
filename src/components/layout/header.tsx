'use client';

import Link from 'next/link';
import { useAuth } from '@/hooks/use-auth';
import { Button } from '@/components/ui/button';
import { LogIn, LogOut, PlusCircle, ShoppingBag, User as UserIcon } from 'lucide-react';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from '../ui/dropdown-menu';

export default function Header() {
  const { user, logout, loading } = useAuth();

  return (
    <header className="bg-card/80 backdrop-blur-lg border-b sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2 font-headline text-2xl font-bold text-primary">
            <ShoppingBag />
            LocalDeal Pro
          </Link>
          <div className="flex items-center gap-2">
            {loading ? (
              <div className="h-10 w-24 bg-muted/50 rounded-md animate-pulse"></div>
            ) : user ? (
              <>
                {user.role === 'shop owner' && (
                  <Button asChild variant="outline" className="hidden sm:flex border-accent text-accent-foreground hover:bg-accent/80 hover:text-accent-foreground">
                    <Link href="/offers/new">
                      <PlusCircle className="mr-2" />
                      Add Offer
                    </Link>
                  </Button>
                )}
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                       <Avatar>
                        <AvatarImage src={`https://api.dicebear.com/7.x/micah/svg?seed=${user.email}`} alt={user.name} />
                        <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <DropdownMenuLabel className="font-normal">
                      <div className="flex flex-col space-y-1">
                        <p className="text-sm font-medium leading-none">{user.name}</p>
                        <p className="text-xs leading-none text-muted-foreground">{user.email}</p>
                        <p className="text-xs leading-none text-accent-foreground capitalize bg-accent/20 rounded-full px-2 py-0.5 w-fit mt-1">{user.role}</p>
                      </div>
                    </DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    {user.role === 'shop owner' && (
                       <DropdownMenuItem asChild className="sm:hidden">
                        <Link href="/offers/new"><PlusCircle className="mr-2 h-4 w-4" /><span>Add Offer</span></Link>
                      </DropdownMenuItem>
                    )}
                    <DropdownMenuItem disabled><UserIcon className="mr-2 h-4 w-4" /><span>Profile</span></DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={logout}>
                      <LogOut className="mr-2 h-4 w-4" />
                      <span>Log out</span>
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </>
            ) : (
              <>
                <Button asChild variant="ghost">
                  <Link href="/auth/login"><LogIn className="mr-2" />Log In</Link>
                </Button>
                <Button asChild>
                  <Link href="/auth/signup">Sign Up</Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
