'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Bar,
  BarChart,
  Line,
  LineChart,
  ResponsiveContainer,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
} from "recharts";
import { mockSessions, performanceTrends } from "@/lib/data";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ArrowUp, ArrowDown, Bot, BarChart3, CalendarDays } from "lucide-react";

const radarData = [
  { subject: 'Clarity', A: 85, fullMark: 100 },
  { subject: 'Pace', A: 82, fullMark: 100 },
  { subject: 'Tone', A: 88, fullMark: 100 },
  { subject: 'STAR Method', A: 75, fullMark: 100 },
  { subject: 'Relevance', A: 88, fullMark: 100 },
  { subject: 'Confidence', A: 90, fullMark: 100 },
];

export default function AnalyticsPage() {
  const completedSessions = mockSessions.filter(
    (s) => s.status === 'Completed'
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sessions</CardTitle>
            <Bot className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Avg. Score</CardTitle>
            <BarChart3 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">88%</div>
            <p className="text-xs text-muted-foreground flex items-center">
              <ArrowUp className="h-3 w-3 text-green-500 mr-1"/>+5% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Time Practiced</CardTitle>
            <CalendarDays className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">4h 32m</div>
            <p className="text-xs text-muted-foreground">+1h 15m from last month</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle className="font-headline">Performance Over Time</CardTitle>
            <CardDescription>
              Track your improvement across key metrics.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={performanceTrends}>
                <XAxis dataKey="session" stroke="#888888" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#888888" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `${value}%`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    borderColor: "hsl(var(--border))",
                    borderRadius: "var(--radius)",
                  }}
                />
                <Legend wrapperStyle={{fontSize: "14px"}}/>
                <Line type="monotone" dataKey="clarity" name="Clarity" stroke="hsl(var(--primary))" strokeWidth={2} />
                <Line type="monotone" dataKey="pace" name="Pace" stroke="hsl(var(--accent))" strokeWidth={2} />
                <Line type="monotone" dataKey="tone" name="Tone" stroke="#FFC658" strokeWidth={2}/>
                <Line type="monotone" dataKey="relevance" name="Relevance" stroke="#FF8042" strokeWidth={2} />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
         <Card className="lg:col-span-2">
           <CardHeader>
            <CardTitle className="font-headline">Skills Radar</CardTitle>
            <CardDescription>
              A breakdown of your current strengths.
            </CardDescription>
          </CardHeader>
           <CardContent>
             <ResponsiveContainer width="100%" height={300}>
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={radarData}>
                <PolarGrid />
                <PolarAngleAxis dataKey="subject" />
                <PolarRadiusAxis angle={30} domain={[0, 100]} />
                <Radar name="You" dataKey="A" stroke="hsl(var(--primary))" fill="hsl(var(--primary))" fillOpacity={0.6} />
                 <Tooltip
                    contentStyle={{
                      backgroundColor: "hsl(var(--card))",
                      borderColor: "hsl(var(--border))",
                      borderRadius: "var(--radius)",
                    }}
                 />
              </RadarChart>
             </ResponsiveContainer>
           </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="font-headline">Session History</CardTitle>
          <CardDescription>Review your past mock interviews.</CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Date</TableHead>
                <TableHead>Topic</TableHead>
                <TableHead>Score</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {completedSessions.map((session) => (
                <TableRow key={session.id}>
                  <TableCell>{format(session.date, 'PPP')}</TableCell>
                  <TableCell className="font-medium">{session.topic}</TableCell>
                  <TableCell>
                    <Badge variant={session.overallScore > 80 ? "default" : "secondary"} className={session.overallScore > 80 ? 'bg-green-500/20 text-green-700 border-green-400' : ''}>
                      {session.overallScore}%
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{session.status}</Badge>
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
