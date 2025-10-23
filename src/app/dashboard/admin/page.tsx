
'use client';

import { useState, useEffect } from 'react';
import { AppLayout } from '@/components/layout/AppLayout';
import { useAuth } from '@/context/AuthContext';
import { Loader2, AlertTriangle, Users, MoreHorizontal, UserCheck, UserX, Trash2, Image as ImageIcon } from 'lucide-react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { getAllUsers, toggleUserSuspension, deleteUserAccount } from '@/lib/admin-actions';
import { useToast } from '@/hooks/use-toast';

interface UserData {
  uid: string;
  email?: string;
  displayName?: string;
  disabled: boolean;
  creationTime: string;
  lastSignInTime: string;
  role: string;
}

export default function AdminDashboardPage() {
  const { currentUser, userRole, loading: authLoading } = useAuth();
  const { toast } = useToast();
  
  const [users, setUsers] = useState<UserData[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = async () => {
    if (!currentUser) return;
    setIsLoading(true);
    setError(null);
    try {
      const fetchedUsers = await getAllUsers(currentUser.uid);
      setUsers(fetchedUsers);
    } catch (err: any) {
        if (err.message.includes('permission') || err.message.includes('not-found')) {
            console.log("No users found or permission issue, likely an empty collection.");
            setUsers([]); // Set to empty array to show "No users found" message
        } else {
            setError(err.message || "Failed to fetch users.");
            console.error(err);
        }
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading && currentUser && userRole === 'admin') {
      fetchData();
    } else if (!authLoading) {
      setIsLoading(false);
    }
  }, [currentUser, userRole, authLoading]);

  const handleToggleSuspension = async (uid: string, isDisabled: boolean) => {
    try {
        await toggleUserSuspension(uid, !isDisabled, currentUser?.uid);
        toast({ title: 'Success', description: `User has been ${!isDisabled ? 'suspended' : 're-enabled'}.` });
        fetchData(); // Refresh data
    } catch (err: any) {
        toast({ title: 'Error', description: err.message, variant: 'destructive' });
    }
  };
  
  const handleDeleteUser = async (uid: string) => {
      try {
          await deleteUserAccount(uid, currentUser?.uid);
          toast({ title: 'Success', description: 'User account has been deleted.' });
          fetchData(); // Refresh data
      } catch (err: any) {
          toast({ title: 'Error', description: err.message, variant: 'destructive' });
      }
  };

  if (authLoading || isLoading) {
    return (
      <AppLayout><div className="flex justify-center items-center h-[60vh]"><Loader2 className="h-12 w-12 animate-spin text-primary" /></div></AppLayout>
    );
  }

  if (userRole !== 'admin') {
    return (
      <AppLayout>
        <div className="text-center py-10">
          <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
          <h1 className="font-headline text-xl font-bold text-destructive mb-3">Access Denied</h1>
          <p className="text-muted-foreground mb-6 text-sm">You do not have permission to view this page.</p>
          <Button asChild variant="outline"><Link href="/dashboard/neutral">Back to Dashboard</Link></Button>
        </div>
      </AppLayout>
    );
  }

  if (error) {
     return (
        <AppLayout>
            <div className="text-center py-10">
                <AlertTriangle className="h-12 w-12 text-destructive mx-auto mb-4" />
                <h1 className="font-headline text-xl font-bold text-destructive mb-3">Error Loading Data</h1>
                <p className="text-muted-foreground mb-6 text-sm">{error}</p>
            </div>
        </AppLayout>
     )
  }

  return (
    <AppLayout>
      <div className="space-y-8">
        <section>
          <h1 className="font-headline text-3xl font-bold text-primary mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground text-base">Manage users, content, and platform settings.</p>
        </section>

        <div className="grid md:grid-cols-2 gap-6">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2"><Users /> User Management</CardTitle>
                    <CardDescription>View, suspend, or delete user accounts.</CardDescription>
                </CardHeader>
            </Card>
             <Link href="/dashboard/admin/images">
                <Card className="hover:bg-card/90 hover:border-accent transition-all">
                    <CardHeader>
                        <CardTitle className="flex items-center gap-2"><ImageIcon /> Image Management</CardTitle>
                        <CardDescription>Manage sitewide placeholder images.</CardDescription>
                    </CardHeader>
                </Card>
            </Link>
        </div>

        <Card>
            <CardHeader>
                <CardTitle>All Users</CardTitle>
            </CardHeader>
            <CardContent>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Display Name</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Role</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead><span className="sr-only">Actions</span></TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {users.length === 0 ? (
                             <TableRow>
                                <TableCell colSpan={6} className="h-24 text-center">
                                    No users found.
                                </TableCell>
                            </TableRow>
                        ) : (
                            users.map(user => (
                                <TableRow key={user.uid}>
                                    <TableCell className="font-medium">{user.displayName || 'N/A'}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell><Badge variant="secondary" className="capitalize">{user.role}</Badge></TableCell>
                                    <TableCell>
                                        <Badge variant={user.disabled ? 'destructive' : 'default'} className="bg-opacity-20 text-opacity-100">
                                            {user.disabled ? 'Suspended' : 'Active'}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>{new Date(user.creationTime).toLocaleDateString()}</TableCell>
                                    <TableCell>
                                        <AlertDialog>
                                            <DropdownMenu>
                                                <DropdownMenuTrigger asChild>
                                                    <Button variant="ghost" className="h-8 w-8 p-0">
                                                        <span className="sr-only">Open menu</span>
                                                        <MoreHorizontal className="h-4 w-4" />
                                                    </Button>
                                                </DropdownMenuTrigger>
                                                <DropdownMenuContent align="end">
                                                    <DropdownMenuItem onClick={() => handleToggleSuspension(user.uid, user.disabled)}>
                                                        {user.disabled ? <UserCheck className="mr-2 h-4 w-4"/> : <UserX className="mr-2 h-4 w-4"/>}
                                                        {user.disabled ? 'Un-suspend' : 'Suspend'}
                                                    </DropdownMenuItem>
                                                    <AlertDialogTrigger asChild>
                                                        <DropdownMenuItem className="text-destructive focus:bg-destructive/20 focus:text-destructive">
                                                            <Trash2 className="mr-2 h-4 w-4"/> Delete
                                                        </DropdownMenuItem>
                                                    </AlertDialogTrigger>
                                                </DropdownMenuContent>
                                            </DropdownMenu>

                                            <AlertDialogContent>
                                                <AlertDialogHeader>
                                                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                                                    <AlertDialogDescription>
                                                        This action cannot be undone. This will permanently delete the user's account and remove their data from our servers.
                                                    </AlertDialogDescription>
                                                </AlertDialogHeader>
                                                <AlertDialogFooter>
                                                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                    <AlertDialogAction onClick={() => handleDeleteUser(user.uid)} className="bg-destructive hover:bg-destructive/90">Delete</AlertDialogAction>
                                                </AlertDialogFooter>
                                            </AlertDialogContent>
                                        </AlertDialog>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
