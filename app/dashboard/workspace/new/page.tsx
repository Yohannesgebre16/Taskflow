import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { createWorkspace } from "../actions/workspace";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
export default function Workspace() {
  return (
    <div className="container mx-auto max-w-lg py-10">
      <Card>
        <CardHeader>
          <CardTitle>Create Workspace</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={createWorkspace} className="space-y-4 max-w-md">
            <div className="space-y-4">
              <Label htmlFor="name">Workspace name</Label>
              <Input
                id="name"
                name="name"
                placeholder="eg. Developer team"
                required
              />
            </div>
            <div>
              <Label htmlFor="description">Description(optional)</Label>
              <Input
                id="description"
                name="description"
                placeholder="what is this workspace about?"
              />
            </div>
            <Button type="submit">Create Workspace</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
