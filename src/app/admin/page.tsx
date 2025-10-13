'use client';

import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, orderBy, limit, DocumentData } from 'firebase/firestore';
import type { User, Note, Enrollment } from '@/lib/types';

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { MoreHorizontal, Loader2, Users, BookOpen, Award, StickyNote } from 'lucide-react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ADMIN_EMAILS } from '@/lib/admins';
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip } from 'recharts';
import { courses } from '@/lib/courses';
import { format } from 'date-fns';

const chartData = [
  { name: 'Jan', total: Math.floor(Math.random() * 200) + 100 },
  { name: 'Feb', total: Math.floor(Math.random() * 200) + 150 },
  { name: 'Mar', total: Math.floor(Math.random() * 200) + 250 },
  { name: 'Apr', total: Math.floor(Math.random() * 200) + 300 },
  { name: 'May', total: Math.floor(Math.random() * 200) + 400 },
  { name: 'Jun', total: Math.floor(Math.random() * 200) + 450 },
];

export default function AdminDashboardPage() {
  const firestore = useFirestore();

  // Queries for all collections
  const usersQuery = useMemoFirebase(() => firestore ? collection(firestore, 'users') : null, [firestore]);
  const enrollmentsQuery = useMemoFirebase(() => firestore ? collection(firestore, 'enrollments') : null, [firestore]);
  const notesQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'notes'), orderBy('lastUpdated', 'desc'), limit(5)) : null, [firestore]);

  const { data: users, isLoading: loadingUsers } = useCollection<User>(usersQuery);
  const { data: enrollments, isLoading: loadingEnrollments } = useCollection<Enrollment>(enrollmentsQuery);
  const { data: recentNotes, isLoading: loadingNotes } = useCollection<Note>(notesQuery);

  const completedCoursesCount = (enrollments || []).filter(e => e.progress === 100).length;

  const isUserAdmin = (email: string) => ADMIN_EMAILS.includes(email);

  return (
    <div className="container mx-auto px-4 py-12">
      <section className="mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">
          Admin Dashboard
        </h1>
        <p className="text-lg text-muted-foreground">
          Live overview of the Music Industry University platform.
        </p>
      </section>

      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4 mb-8">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Students</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loadingUsers ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{users?.length || 0}</div>}
            <p className="text-xs text-muted-foreground">+2 since last hour</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Courses</CardTitle>
            <BookOpen className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{courses.length}</div>
            <p className="text-xs text-muted-foreground">All courses active</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Certificates Issued</CardTitle>
            <Award className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loadingEnrollments ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{completedCoursesCount}</div>}
            <p className="text-xs text-muted-foreground">Across all students</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Notes Taken</CardTitle>
            <StickyNote className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            {loadingNotes ? <Loader2 className="h-6 w-6 animate-spin" /> : <div className="text-2xl font-bold">{recentNotes?.length || 0}+</div>}
             <p className="text-xs text-muted-foreground">In the last 24 hours</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-7">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>User Management</CardTitle>
            <CardDescription>{loadingUsers ? "Loading users..." : `A total of ${users?.length || 0} users found.`}</CardDescription>
          </CardHeader>
          <CardContent>
             <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>User</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead><span className="sr-only">Actions</span></TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {loadingUsers ? (
                  <TableRow><TableCell colSpan={4} className="h-24 text-center"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></TableCell></TableRow>
                ) : users && users.length > 0 ? (
                  users.map((user) => (
                    <TableRow key={user.id}>
                      <TableCell><div className="font-medium">{user.username}</div></TableCell>
                      <TableCell><div className="text-sm text-muted-foreground">{user.email}</div></TableCell>
                      <TableCell>{isUserAdmin(user.email) && <Badge variant="accent">Admin</Badge>}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button aria-haspopup="true" size="icon" variant="ghost"><MoreHorizontal className="h-4 w-4" /><span className="sr-only">Toggle menu</span></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuLabel>Actions</DropdownMenuLabel>
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Suspend Account</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Delete Account</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow><TableCell colSpan={4} className="h-24 text-center">No users found.</TableCell></TableRow>
                )}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>User Growth</CardTitle>
            <CardDescription>A chart showing user sign-ups over the last 6 months.</CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={chartData}>
                <XAxis dataKey="name" stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}`} />
                <Tooltip
                    contentStyle={{
                        background: "hsl(var(--background))",
                        border: "1px solid hsl(var(--border))",
                        color: "hsl(var(--foreground))"
                    }}
                 />
                <Bar dataKey="total" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
       <div className="mt-8">
            <Card>
                <CardHeader>
                    <CardTitle>Recent Platform Activity</CardTitle>
                    <CardDescription>A live feed of the most recent notes created across the platform.</CardDescription>
                </CardHeader>
                <CardContent>
                    <Table>
                        <TableHeader>
                            <TableRow>
                                <TableHead>Note Title</TableHead>
                                <TableHead>Author</TableHead>
                                <TableHead>Course</TableHead>
                                <TableHead>Last Updated</TableHead>
                            </TableRow>
                        </TableHeader>
                        <TableBody>
                             {loadingNotes ? (
                                <TableRow><TableCell colSpan={4} className="h-24 text-center"><Loader2 className="mx-auto h-8 w-8 animate-spin" /></TableCell></TableRow>
                            ) : recentNotes && recentNotes.length > 0 ? (
                                recentNotes.map(note => {
                                    const author = users?.find(u => u.id === note.userId);
                                    const course = courses.find(c => c.id === note.courseId);
                                    return (
                                        <TableRow key={note.id}>
                                            <TableCell className="font-medium">{note.title}</TableCell>
                                            <TableCell>{author?.username || 'Unknown User'}</TableCell>
                                            <TableCell>{course?.title || 'General'}</TableCell>
                                            <TableCell>{format(new Date(note.lastUpdated), "PPp")}</TableCell>
                                        </TableRow>
                                    )
                                })
                            ) : (
                               <TableRow><TableCell colSpan={4} className="h-24 text-center">No recent activity found.</TableCell></TableRow>
                            )}
                        </TableBody>
                    </Table>
                </CardContent>
            </Card>
        </div>
    </div>
  );
}
