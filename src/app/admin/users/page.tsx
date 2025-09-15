import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MoreHorizontal } from "lucide-react";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// NOTE: In a real application, you would use a backend function (e.g., Firebase Functions)
// to fetch the complete user list from Firebase Auth. The client-side SDK cannot list users.
const placeholderUsers = [
  { id: "user-1", email: "student1@example.com", name: "Alex Johnson", enrolled: "2024-05-01", status: "Active" },
  { id: "user-2", email: "student2@example.com", name: "Maria Garcia", enrolled: "2024-04-15", status: "Active" },
  { id: "user-3", email: "artist_rebel@example.com", name: "Casey Williams", enrolled: "2024-03-20", status: "Suspended" },
  { id: "user-4", email: "admin@musicindustry.university", name: "Admin User", enrolled: "2024-01-01", status: "Active", isAdmin: true },
  { id: "user-5", email: "producer_pro@example.com", name: "Jordan Lee", enrolled: "2024-05-10", status: "Active" },
];

export default function UserManagementPage() {
  return (
    <div className="container mx-auto px-4 py-12">
      <section className="mb-12">
        <h1 className="text-4xl md:text-5xl font-headline font-bold tracking-tight mb-2">
          User Management
        </h1>
        <p className="text-lg text-muted-foreground">
          View, edit, and manage all user accounts on the platform.
        </p>
      </section>

      <Card>
        <CardHeader>
          <CardTitle>All Users</CardTitle>
          <CardDescription>Total of {placeholderUsers.length} users found.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>User</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Date Enrolled</TableHead>
                <TableHead>
                  <span className="sr-only">Actions</span>
                </TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {placeholderUsers.map((user) => (
                <TableRow key={user.id}>
                  <TableCell>
                    <div className="font-medium">{user.name} {user.isAdmin && <Badge variant="accent">Admin</Badge>}</div>
                    <div className="text-sm text-muted-foreground">{user.email}</div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={user.status === 'Active' ? 'default' : 'destructive'}>
                      {user.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{new Date(user.enrolled).toLocaleDateString()}</TableCell>
                  <TableCell>
                     <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button aria-haspopup="true" size="icon" variant="ghost">
                          <MoreHorizontal className="h-4 w-4" />
                          <span className="sr-only">Toggle menu</span>
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end">
                        <DropdownMenuLabel>Actions</DropdownMenuLabel>
                        <DropdownMenuItem>View Details</DropdownMenuItem>
                        <DropdownMenuItem>Suspend Account</DropdownMenuItem>
                         <DropdownMenuItem className="text-destructive">Delete Account</DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
