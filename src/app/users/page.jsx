import AddUserModal from "@/components/AddUserModal";
import UsersTable from "@/components/UsersTable";
import { addUser } from "@/lib/actions";
import { getUsers } from "@/lib/data";
import React from "react";

const UsersPage = async () => {
  const users = await getUsers();

  return (
    <div className="max-w-7xl mx-auto py-15">
      <div className="flex justify-between">
        <h2 className="text-2xl font-semibold ">User Management</h2>
        <AddUserModal addUserAction={addUser} />
      </div>
      <div className="mt-6">
        <UsersTable users={users} />
      </div>
    </div>
  );
};

export default UsersPage;
