"use client";
import { Envelope, PersonPlus } from "@gravity-ui/icons";
import { Button, Input, Label, Modal, Surface, TextField } from "@heroui/react";

const AddUserModal = ({ addUserAction }) => {
  return (
    <Modal>
      <Button variant="secondary">
        <PersonPlus /> Add User
      </Button>
      <Modal.Backdrop>
        <Modal.Container placement="auto">
          <Modal.Dialog className="sm:max-w-md">
            <Modal.CloseTrigger />
            <Modal.Header>
              <Modal.Heading>Add User</Modal.Heading>
            </Modal.Header>
            <Modal.Body className="p-6">
              <Surface variant="default">
                <form
                  action={addUserAction}
                  className="flex flex-col gap-4"
                >
                  <TextField
                    isRequired
                    className="w-full"
                    name="name"
                    type="text"
                  >
                    <Label>Name</Label>
                    <Input placeholder="Enter your name" />
                  </TextField>
                  <TextField
                    isRequired
                    className="w-full"
                    name="profession"
                    type="text"
                  >
                    <Label>Profession</Label>
                    <Input placeholder="Enter your Profession" />
                  </TextField>
                  <TextField isRequired className="w-full" name="age">
                    <Label>Age</Label>
                    <Input placeholder="Enter your age" />
                  </TextField>
                  <TextField
                    isRequired
                    className="w-full"
                    name="email"
                    type="email"
                  >
                    <Label>Email</Label>
                    <Input placeholder="Enter your email" />
                  </TextField>
                  <Modal.Footer className="mt-4">
                    <Button slot="close" variant="secondary">
                      Cancel
                    </Button>
                    <Button type="submit" slot="close">Add</Button>
                  </Modal.Footer>
                </form>
              </Surface>
            </Modal.Body>
          </Modal.Dialog>
        </Modal.Container>
      </Modal.Backdrop>
    </Modal>
  );
};

export default AddUserModal;
