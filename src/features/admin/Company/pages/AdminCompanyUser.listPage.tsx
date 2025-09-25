import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'sonner';
import { CompanyUserManagement } from '../components/CompanyUserManagement';
import { mockCompanyData } from '../dummydata/companyData';
import type { CompanyUserData } from '../dummydata/companyUserData';

export function AdminCompanyUserListPage() {
    const navigate = useNavigate();
    const { companyId } = useParams<{ companyId: string }>();

    // Find company name from the ID
    const company = mockCompanyData.find(c => c.id === companyId);
    const companyName = company?.name || 'Unknown Company';

    const handleUserSelect = (userId: string) => {
        navigate(`/_admin_/building/company/${companyId}/user/${userId}`);
    };

    const handleLoginAsUser = (user: CompanyUserData) => {
        console.log('Admin Company User List Page - Login as user:', user.fullName, user.email);
        // You can add additional logic here for admin-level login handling
        // For example: redirect to admin dashboard with user context, log the action, etc.
        toast.success(`Admin login initiated for ${user.fullName} (${user.email})`);
        window.open("/dashboard", "_blank");
    };

    return (
        <CompanyUserManagement
            onUserSelect={handleUserSelect}
            onLoginAsUser={handleLoginAsUser}
            companyId={companyId}
            companyName={companyName}
        />
    );
}
