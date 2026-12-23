import { auth } from '@/auth';
import { listUsers } from '@/lib/users';
import { addUser, toggleUserActive, adminResetPassword } from './actions';
import PasswordInput from '@/components/admin/PasswordInput';
import ConfirmSubmitButton from '@/components/admin/ConfirmSubmitButton';
import AdminActionForm from '@/components/admin/AdminActionForm';

export default async function AdminUsersPage() {
  const session = await auth();
  const users = await listUsers();

  return (
    <div>
      <h1>Admin Users</h1>
      <p className="lede">Anyone listed here can log in to this dashboard and edit the site.</p>

      <div className="admin-card">
        <h2 style={{ marginBottom: '0.8rem' }}>Add admin</h2>
        <AdminActionForm action={addUser} successMessage="Admin added." resetOnSuccess>
          <div className="admin-field">
            <label htmlFor="email">Email</label>
            <input id="email" name="email" type="email" required />
          </div>
          <div className="admin-field">
            <label htmlFor="password">Temporary password</label>
            <PasswordInput id="password" name="password" required minLength={8} />
            <span className="hint">At least 8 characters. They should change it after first login.</span>
          </div>
          <button type="submit" className="admin-btn admin-btn-primary">Add admin</button>
        </AdminActionForm>
      </div>

      <div className="admin-card">
        <h2 style={{ marginBottom: '0.8rem' }}>All admins</h2>
        <div className="admin-table-scroll">
        <table className="admin-table">
          <thead>
            <tr>
              <th>Email</th>
              <th>Status</th>
              <th>Reset password</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id}>
                <td>
                  {u.email}
                  {u.id.toString() === session?.user?.id && ' (you)'}
                </td>
                <td>{u.is_active ? 'Active' : 'Deactivated'}</td>
                <td>
                  <AdminActionForm action={adminResetPassword} successMessage="Password reset." resetOnSuccess compact>
                    <div style={{ display: 'flex', gap: '0.4rem' }}>
                      <input type="hidden" name="id" value={u.id} />
                      <PasswordInput name="password" placeholder="New password" minLength={8} required />
                      <ConfirmSubmitButton
                        className="admin-btn admin-btn-sm"
                        confirmMessage={`Reset the password for ${u.email}? They'll need the new password to log in.`}
                      >
                        Reset
                      </ConfirmSubmitButton>
                    </div>
                  </AdminActionForm>
                </td>
                <td>
                  <AdminActionForm action={toggleUserActive} successMessage={u.is_active ? 'Deactivated.' : 'Reactivated.'} compact>
                    <input type="hidden" name="id" value={u.id} />
                    <input type="hidden" name="nextActive" value={(!u.is_active).toString()} />
                    <ConfirmSubmitButton
                      className={`admin-btn admin-btn-sm${u.is_active ? ' admin-btn-danger' : ''}`}
                      confirmMessage={
                        u.is_active
                          ? `Deactivate ${u.email}? They won't be able to log in until reactivated.`
                          : `Reactivate ${u.email}?`
                      }
                    >
                      {u.is_active ? 'Deactivate' : 'Reactivate'}
                    </ConfirmSubmitButton>
                  </AdminActionForm>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        </div>
      </div>
    </div>
  );
}
