import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

const classes = [
  {
    time: "06:00 AM",
    class: "Sunrise Yoga",
    instructor: "Elena",
    type: "Mind & Body",
  },
  {
    time: "07:00 AM",
    class: "HIIT Blast",
    instructor: "Mark",
    type: "Cardio",
  },
  {
    time: "09:00 AM",
    class: "Power Lifting",
    instructor: "David",
    type: "Strength",
  },
  {
    time: "12:00 PM",
    class: "Zumba Party",
    instructor: "Sofia",
    type: "Cardio",
  },
  {
    time: "04:00 PM",
    class: "Spin Cycle",
    instructor: "Chris",
    type: "Cardio",
  },
  {
    time: "06:00 PM",
    class: "CrossFit",
    instructor: "Alex",
    type: "Strength",
  },
  {
    time: "07:30 PM",
    class: "Cool-down Pilates",
    instructor: "Jessica",
    type: "Flexibility",
  },
];

export default function SchedulePage() {
  return (
    <div className="space-y-6">
        <div>
            <h1 className="text-3xl font-bold font-headline tracking-tight">Class Schedule</h1>
            <p className="text-muted-foreground">Find your next workout session. Book your spot now!</p>
        </div>
        <Card>
            <CardContent className="p-0">
                <Table>
                    <TableHeader>
                        <TableRow>
                        <TableHead className="w-[120px]">Time</TableHead>
                        <TableHead>Class</TableHead>
                        <TableHead>Instructor</TableHead>
                        <TableHead>Type</TableHead>
                        <TableHead className="text-right">Action</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {classes.map((item) => (
                        <TableRow key={item.class}>
                            <TableCell className="font-medium">{item.time}</TableCell>
                            <TableCell>{item.class}</TableCell>
                            <TableCell>{item.instructor}</TableCell>
                            <TableCell>
                                <Badge variant={
                                    item.type === 'Cardio' ? 'destructive' : 
                                    item.type === 'Strength' ? 'default' : 
                                    'secondary'
                                }>{item.type}</Badge>
                            </TableCell>
                            <TableCell className="text-right">
                                <Button variant="outline" size="sm">Join Class</Button>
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
