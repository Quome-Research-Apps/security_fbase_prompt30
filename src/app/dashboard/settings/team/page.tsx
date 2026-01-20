'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useSubscription } from '@/lib/hooks/use-subscription';
import { useToast } from '@/hooks/use-toast';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import Link from 'next/link';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { AlertTriangle } from 'lucide-react';

const initialMembers = [
    { name: 'Alice', email: 'alice@example.com', role: 'Owner' },
];


export default function TeamPage() {
    const { plan, usage } = useSubscription();
    const { toast } = useToast();
    const [members, setMembers] = useState(initialMembers);
    const [email, setEmail] = useState('');
    
    const atLimit = members.length >= plan.limits.teamMembers;

    const handleInvite = (e: React.FormEvent) => {
        e.preventDefault();
        if(atLimit) {
            toast({
                title: "Team limit reached!",
                description: "Please upgrade your plan to invite more members.",
                variant: 'destructive'
            });
            return;
        }

        setMembers([...members, { name: 'New Member', email: email, role: 'Member' }]);
        setEmail('');
        toast({
            title: 'Invite Sent!',
            description: `${email} has been invited to your team.`,
        });
    }

  return (
    <div className="space-y-6">
        {atLimit && (
            <Alert variant="destructive">
                <AlertTriangle className="h-4 w-4" />
                <AlertTitle>Team Member Limit Reached</AlertTitle>
                <AlertDescription>
                    You have reached the maximum number of team members for the {plan.name} plan.
                    <Link href="/pricing" className="font-bold underline ml-2">Upgrade your plan</Link> to add more.
                </AlertDescription>
            </Alert>
        )}
      <Card>
        <CardHeader>
          <CardTitle>Invite Members</CardTitle>
          <CardDescription>Invite new members to collaborate on your projects.</CardDescription>
        </CardHeader>
        <form onSubmit={handleInvite}>
            <CardContent>
            <div className="space-y-2">
                <Label htmlFor="email">Email address</Label>
                <div className="flex gap-2">
                    <Input id="email" type="email" placeholder="member@example.com" value={email} onChange={e => setEmail(e.target.value)} required disabled={atLimit} />
                    <Button type="submit" disabled={atLimit}>Invite</Button>
                </div>
            </div>
            </CardContent>
        </form>
      </Card>
      
      <Card>
        <CardHeader>
            <CardTitle>Team Members</CardTitle>
            <CardDescription>
                You have used {members.length} of {plan.limits.teamMembers} team member slots.
            </CardDescription>
        </CardHeader>
        <CardContent>
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Member</TableHead>
                        <TableHead>Role</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {members.map(member => (
                        <TableRow key={member.email}>
                            <TableCell>
                                <div className="flex items-center gap-4">
                                    <Avatar>
                                        <AvatarImage />
                                        <AvatarFallback>{member.name.charAt(0)}</AvatarFallback>
                                    </Avatar>
                                    <div>
                                        <p className="font-medium">{member.name}</p>
                                        <p className="text-sm text-muted-foreground">{member.email}</p>
                                    </div>
                                </div>
                            </TableCell>
                            <TableCell>
                                <Badge variant={member.role === 'Owner' ? 'default' : 'secondary'}>{member.role}</Badge>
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
