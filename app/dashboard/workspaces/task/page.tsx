import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectGroup,
  SelectTrigger,
  SelectValue,
  SelectLabel,
} from "@/components/ui/select";
import { createTask } from "../actions/task";
export default function Task() {
  return (
    <div>
      {/* Title , description status and also priority is needed so */}
      <Card>
        <CardHeader>
          <CardTitle>
            Create Task{" "}
            {/* in the future i am gonna make it with ${} about that specfic workspace name is show up */}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createTask} className="px-20 py-13 space-y-6">
            <div className="space-y-6">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="Building Dashboard page"
                required
              />
            </div>
            <div className="space-y-6">
              <Label htmlFor="description">Description</Label>
              <Input
                id="description"
                name="description"
                placeholder="Fill description about the task"
              />
            </div>

            <div>
              {/*status select or dropdown tag*/}

              <Select>
                <SelectTrigger className="w-[90px]">
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="HIGH">HIGH</SelectItem>
                  <SelectItem value="MEDIUM">MEDIUM</SelectItem>
                  <SelectItem value="LOW">LOW</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div>
              {/*priority dropdown High,Mediumand also Low */}
              <Select>
                <SelectTrigger className="w-[90px]">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="TODO">TODO</SelectItem>
                  <SelectItem value="IN_PROGRESS">IN_PROGRESS</SelectItem>
                  <SelectItem value="DONE">DONE</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <Button type="submit">Create Task</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
