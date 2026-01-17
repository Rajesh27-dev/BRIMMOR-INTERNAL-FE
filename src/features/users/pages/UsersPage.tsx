import { useEffect, useState } from "react";
import { Grid } from "@mui/material";
import { useUserStore } from "../store/user.store";
import UserCard from "../components/UserCard";
import UserToolbar from "../components/UserToolbar";
import AssignUserDialog from "../components/AssignUserDialog";
import CreateUserDialog from "../components/CreateUserDialog";
import { useOrgStore } from "../../orgs/store/org.store";

const UsersPage = () => {
  const { users, selectedOrgId, setOrg, fetchUsers } =
    useUserStore();
  const { orgs } = useOrgStore();

  const [selectedUser, setSelectedUser] = useState<any>(null);
  const [assignOpen, setAssignOpen] = useState(false);
  const [createOpen, setCreateOpen] = useState(false);

  useEffect(() => {
    fetchUsers();
  }, [selectedOrgId]);

  return (
    <>
      <UserToolbar
        orgs={orgs}
        value={selectedOrgId}
        onChange={setOrg}
        onCreate={() => setCreateOpen(true)}
      />

      <Grid container spacing={3}>
        {users.map((u) => (
          <Grid key={u.userId}>
            <UserCard
              user={u}
              onAssign={() => {
                setSelectedUser(u);
                setAssignOpen(true);
              }}
            />
          </Grid>
        ))}
      </Grid>

      <CreateUserDialog
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />

      <AssignUserDialog
        open={assignOpen}
        onClose={() => setAssignOpen(false)}
        user={selectedUser}
        orgs={orgs}
      />
    </>
  );
};

export default UsersPage;
