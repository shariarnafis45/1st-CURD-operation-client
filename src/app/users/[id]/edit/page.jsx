import { updateUser } from "@/lib/actions";
import { getUserDetails } from "@/lib/data";
import { Button, Input, Label, TextField } from "@heroui/react";
import React from "react";

const UserEditPage = async ({ params }) => {
  const { id } = await params;
  const user = await getUserDetails(id);

  const updateUserWrapper = async (formData) => {
    "use server";
    return updateUser(id, formData);
  };
  return (
    <div className="max-w-7xl mx-auto py-15">
      <h2 className="text-xl font-semibold">Edit User</h2>
      <form
        action={updateUserWrapper}
        className="flex flex-col gap-4 w-xs sm:w-md bg-slate-200 p-7 rounded-md mt-5"
      >
        <TextField
          className="w-full"
          name="name"
          type="text"
          defaultValue={user?.name}
        >
          <Label>Name</Label>
          <Input placeholder="Enter your name" />
        </TextField>
        <TextField
          className="w-full"
          name="profession"
          type="text"
          defaultValue={user?.profession}
        >
          <Label>Profession</Label>
          <Input placeholder="Enter your Profession" />
        </TextField>
        <TextField className="w-full" name="age" defaultValue={user?.age}>
          <Label>Age</Label>
          <Input placeholder="Enter your age" />
        </TextField>
        <TextField
          className="w-full"
          name="email"
          type="email"
          defaultValue={user?.email}
        >
          <Label>Email</Label>
          <Input placeholder="Enter your email" />
        </TextField>

        <div className="flex gap-3 mt-4">
          <Button slot="close" variant="secondary">
            Cancel
          </Button>
          <Button type="submit" slot="close">
            Update
          </Button>
        </div>
      </form>
    </div>
  );
};

export default UserEditPage;
