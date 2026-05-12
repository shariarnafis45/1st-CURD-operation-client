import { Button, Table } from "@heroui/react";
import Link from "next/link";
import React from "react";
import Delete from "./Delete";
import { deleteUser } from "@/lib/actions";

const UsersTable =async ({ users }) => {
  
  return (
    <Table className="w-full p-5">
      <Table.ScrollContainer>
        <Table.Content aria-label="Team members" className="min-w-[600px]">
          <Table.Header>
            <Table.Column isRowHeader>Name</Table.Column>
            <Table.Column>Profession</Table.Column>
            <Table.Column>Age</Table.Column>
            <Table.Column>Email</Table.Column>
            <Table.Column>Actions</Table.Column>
          </Table.Header>
          <Table.Body>
            {users.map((user) => (
              <Table.Row key={user._id}>
                <Table.Cell>{user.name}</Table.Cell>
                <Table.Cell>{user.profession}</Table.Cell>
                <Table.Cell>{user.age}</Table.Cell>
                <Table.Cell>{user.email}</Table.Cell>
                <Table.Cell className='flex gap-3'>
                  <Link href={`/users/${user._id}`}>
                    <Button variant="outline">Details</Button>
                  </Link>
                  <Link href={`/users/${user._id}/edit`}>
                    <Button variant="outline">Edit</Button>
                  </Link>
                  <Delete deleteAction={deleteUser} userId={user._id}/>
                </Table.Cell>
              </Table.Row>
            ))}
          </Table.Body>
        </Table.Content>
      </Table.ScrollContainer>
    </Table>
  );
};

export default UsersTable;
