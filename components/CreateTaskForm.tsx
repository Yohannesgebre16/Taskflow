"use client"
import { Button } from "./ui/button"
import { Label } from "./ui/label"
import { Input } from "./ui/input"
import { SelectItem , SelectTrigger , SelectValue , SelectContent , Select} from "@/components/ui/select"
import { Card , CardContent , CardHeader , CardTitle } from "./ui/card"
import { createTask }  from "@/app/dashboard/workspaces/actions/task"
type Props = {
    workspaceId: number;
}
export function CreateTaskForm ({workspaceId}: Props){
    return(
        <Card>
            <CardHeader>
                <CardTitle>Create Task</CardTitle>
            </CardHeader>
            <CardContent>
               <form action={createTask}>
                <input type="hidden" name="workspaceId" value={workspaceId}/>
                <div className="space-y-2">
                 <Label htmlFor="title">Title</Label>
                 <Input name="title" id="title" placeholder="Fill title about the task" required/>
                </div>
                <div className="space-y-2">
                    <Label htmlFor="description">Description</Label>
                    <Input name="description" id="description" placeholder="Fill decription about the task"/>
                </div>
                <div className="space-y-2">
                    <Label>Priority</Label>
                    <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Priority"/>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="HIGH">HIGH</SelectItem>
                            <SelectItem value="MEDIUM">MEDIUM</SelectItem>
                            <SelectItem value="LOW">LOW</SelectItem>
                        </SelectContent>
                    </Select>

                </div>
                <div className="space-y-2">
                    <Label>Status</Label>
                    <Select>
                        <SelectTrigger>
                            <SelectValue placeholder="select Status"/>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="TODOD">TODO</SelectItem>
                            <SelectItem value="IN_PROGRESS">IN_PROGRESS</SelectItem>
                            <SelectItem value="DONE">DONE</SelectItem>
                        </SelectContent>
                    </Select>
                </div>
                <Button className="w-full" type="submit">Create Task</Button>
               </form>
            </CardContent>
        </Card>
    )

}