import { updateTask }  from "@/app/dashboard/workpsaces/actions/task"
import { Button } from "@/components/ui/button"
import { Label } from "@/components/ui/label"
import {  Select , SelectContent,SelectItem,SelectTrigger,SelectValue,} from "@/components/ui/select"

type Props = {
    task:{
        id: number , 
        title: string,
        description: string | null, 
        status: string , 
        priority: string,
    }
    workspaceId: number
}

export default function EditTaskForm ({task,workspaceId}: Props){
    return(
        <div>
        <form>
            <input type="hidden" name="taskId" value="taskId"/>
            <input type="hidden" name="workspaceId" value="workspaceId"/>
            <div>
                <Label htmlFor="title">Title</Label>
                <Input id="title" name="title" defaultValue={task.title} required/>
            </div>

            <div>
                <Label htmlFor="description">Description</Label>
                <Input id="description" name="description" defaultValue={task.description || ""}/>
            </div>

            <div className="space-y-2">
                <Label>Status</Label>
                <Select>
                    <SelectTrigger>
                        <SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="TODO">TODO<SelectItem>
                        <SelectItem value="IN_PROGRESS">IN_PROGRESS<SelectItem>
                        <SelectItem value="DONE">DONE</SelectItem>
                    <SelectContent>
                </Select>
            </div>
            <div className="space-y-2">
                <Label>Priority</Label>
                <Select>
                    <SelectTrigger>
                        <SelectValue>
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="HIGH">HIGH</SelectItem>
                        <SelectItem value="MEDIUM">MEDIUM</SelectItem>
                        <SelectItem value="LOW">LOW</SelectItem>
                    </SelectContent>
                </Select>
                
            </div>
            <Button type="submit">update Task</Button>
        </form>
        </div>
    )
}

