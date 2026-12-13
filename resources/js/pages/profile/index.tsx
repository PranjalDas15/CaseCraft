import { ErpUser } from '@/types/tables';
import { Head } from '@inertiajs/react';

interface ProfileProps {
    user: ErpUser
}

const index = ({ user }: ProfileProps) => {
    const employee = user.employee;

    return (
        <>
            <Head title="My Profile" />

            <div className="w-full h-full overflow-y-auto p-6 flex flex-col gap-6">
                <div>
                    <h1 className="text-2xl font-semibold text-text-primary">
                        My Profile
                    </h1>
                    <p className="text-sm text-text-secondary mt-1">
                        View your account and personal information.
                    </p>
                </div>

                <div className="bg-secondary border border-border rounded-xl p-6 flex flex-col gap-5">
                    <div className="flex items-center gap-4">
                        <div className="w-16 h-16 rounded-full bg-normal flex items-center justify-center text-white text-xl font-semibold">
                            {employee
                                ? employee.first_name.charAt(0).toUpperCase()
                                : user.username.charAt(0).toUpperCase()}
                        </div>

                        <div>
                            <h2 className="text-lg font-semibold text-text-primary">
                                {employee
                                    ? `${employee.first_name} ${employee.last_name}`
                                    : user.username}
                            </h2>

                            <p className="text-sm text-text-secondary">
                                {user.role?.role_name ?? 'No role assigned'}
                            </p>
                        </div>
                    </div>

                    <div className="border-t border-border pt-5">
                        <h3 className="font-semibold text-text-primary mb-4">
                            Account Information
                        </h3>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                            <ProfileField label="User ID" value={user.user_id} />
                            <ProfileField label="Username" value={user.username} />
                            <ProfileField label="Role" value={user.role?.role_name} />
                            <ProfileField
                                label="Account Status"
                                value={user.is_active ? 'Active' : 'Inactive'}
                            />
                            <ProfileField
                                label="Last Login"
                                value={
                                    user.last_login_at
                                        ? new Date(user.last_login_at).toLocaleString('en-IN')
                                        : 'Never logged in'
                                }
                            />
                        </div>
                    </div>

                    {employee && (
                        <div className="border-t border-border pt-5">
                            <h3 className="font-semibold text-text-primary mb-4">
                                Personal & Employment Information
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                <ProfileField
                                    label="Employee ID"
                                    value={employee.emp_id}
                                />
                                <ProfileField
                                    label="Full Name"
                                    value={`${employee.first_name} ${employee.last_name}`}
                                />
                                <ProfileField
                                    label="Email"
                                    value={employee.email}
                                />
                                <ProfileField
                                    label="Phone"
                                    value={employee.phone}
                                />
                                <ProfileField
                                    label="Date of Birth"
                                    value={String(employee.date_of_birth)}
                                />
                                <ProfileField
                                    label="Joining Date"
                                    value={String(employee.employment?.emp_start_date)}
                                />
                                <ProfileField
                                    label="Job Title"
                                    value={employee.employment?.job_title?.job_title}
                                />
                                <ProfileField
                                    label="Department"
                                    value={employee.employment?.job_title?.department?.dept_name}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
};

const ProfileField = ({
    label,
    value,
}: {
    label: string;
    value?: string | null;
}) => {
    return (
        <div className="flex flex-col gap-1">
            <p className="text-xs text-text-secondary">{label}</p>
            <p className="text-sm font-medium text-text-primary">
                {value || '—'}
            </p>
        </div>
    );
};

export default index;