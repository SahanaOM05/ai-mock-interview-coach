'use client';

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, BarChart3, Bot, CalendarDays } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Bar, BarChart, ResponsiveContainer, XAxis, YAxis, Tooltip, Legend } from "recharts";
import { performanceTrends, mockSessions } from "@/lib/data";
import { format } from "date-fns";

export default function DashboardPage() {
  const upcomingSessions = mockSessions
    .filter((s) => s.status === 'Scheduled' && s.date > new Date())
    .sort((a,b) => a.date.getTime() - b.date.getTime());

  return (
    <div className="flex flex-col gap-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card className="lg:col-span-1 flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Bot className="text-primary" />
              New Mock Interview
            </CardTitle>
            <CardDescription>
              Practice makes perfect. Start a new session now.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <p>
              Choose a job role and get AI-generated questions to simulate a real interview experience.
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild className="w-full">
              <Link href="/interview">
                Start Interview <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card className="lg:col-span-2 flex flex-col">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <BarChart3 className="text-primary"/>
              Performance Snapshot
            </CardTitle>
            <CardDescription>
              Your progress over the last 5 sessions.
            </CardDescription>
          </CardHeader>
          <CardContent className="flex-grow">
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={performanceTrends}>
                 <XAxis dataKey="session" stroke="#888888" fontSize={12} tickLine={false} axisLine={false}/>
                 <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`}/>
                 <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      borderColor: "hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                 />
                 <Legend wrapperStyle={{fontSize: "14px"}}/>
                <Bar dataKey="clarity" fill="hsl(var(--primary))" name="Clarity" radius={[4, 4, 0, 0]} />
                <Bar dataKey="relevance" fill="hsl(var(--accent))" name="Relevance" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline flex items-center gap-2">
            <CalendarDays className="text-primary"/>
            Upcoming Sessions
          </CardTitle>
          <CardDescription>
            Your scheduled mock interviews. Get ready!
          </CardDescription>
        </CardHeader>
        <CardContent>
          {upcomingSessions.length > 0 ? (
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Date</TableHead>
                  <TableHead>Time</TableHead>
                  <TableHead>Topic</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {upcomingSessions.slice(0, 3).map((session) => (
                  <TableRow key={session.id}>
                    <TableCell>{format(session.date, 'PPP')}</TableCell>
                    <TableCell>{format(session.date, 'p')}</TableCell>
                    <TableCell className="font-medium">{session.topic}</TableCell>
                    <TableCell className="text-right">
                       <Button variant="outline" size="sm" asChild>
                        <Link href="/scheduler">Reschedule</Link>
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          ) : (
            <div className="text-center text-muted-foreground py-8">
              <p>No upcoming sessions scheduled.</p>
              <Button variant="link" asChild><Link href="/scheduler">Schedule Now</Link></Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
