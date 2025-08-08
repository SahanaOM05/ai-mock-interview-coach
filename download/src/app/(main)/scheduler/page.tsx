'use client';

import { useState } from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Calendar } from '@/components/ui/calendar';
import { type InterviewSession } from '@/lib/types';
import { mockSessions } from '@/lib/data';
import { format } from 'date-fns';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { PlusCircle } from 'lucide-react';

export default function SchedulerPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [sessions, setSessions] = useState<InterviewSession[]>(mockSessions);

  const selectedDaySessions = sessions.filter(
    (session) =>
      date && format(session.date, 'yyyy-MM-dd') === format(date, 'yyyy-MM-dd')
  );

  return (
    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
      <div className="lg:col-span-2">
        <Card>
          <CardContent className="p-0">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              className="w-full"
              modifiers={{ scheduled: sessions.map(s => s.date) }}
              modifiersStyles={{ scheduled: { 
                color: 'hsl(var(--accent-foreground))', 
                backgroundColor: 'hsl(var(--accent))' 
              }}}
            />
          </CardContent>
        </Card>
      </div>
      <div className="lg:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline">
              {date ? format(date, 'PPP') : 'Select a date'}
            </CardTitle>
            <CardDescription>
              Your scheduled sessions for this day.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedDaySessions.length > 0 ? (
              selectedDaySessions.map((session) => (
                <div
                  key={session.id}
                  className="rounded-lg border p-4 space-y-2"
                >
                  <h4 className="font-semibold">{session.topic}</h4>
                  <div className="flex justify-between items-center">
                    <Badge variant="outline">
                      {format(session.date, 'p')}
                    </Badge>
                    <Badge>{session.status}</Badge>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center text-muted-foreground py-8">
                <p>No sessions scheduled for this day.</p>
              </div>
            )}
             <Button className="w-full mt-4">
              <PlusCircle className="h-4 w-4 mr-2" />
              Schedule New Interview
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
