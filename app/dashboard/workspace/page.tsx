import { Input } from "../../../components/ui/input";
import { Button } from "../../../components/ui/button";
import { Label } from "../../../components/ui/label";

export default function Workspace() {
  return (
    <form className="space-y-4 max-w-md">
      <div>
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
  );
}
