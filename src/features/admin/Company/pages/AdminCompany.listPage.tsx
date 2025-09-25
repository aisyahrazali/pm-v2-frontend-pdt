import { useNavigate } from 'react-router-dom';
import { CompanyManagement } from '../components/CompanyManagement';

export function AdminCompanyListPage() {
    const navigate = useNavigate();

    const handleCompanySelect = (companyId: string) => {
        navigate(`/_admin_/building/company/${companyId}`);
    };

    return (
        <CompanyManagement
            onCompanySelect={handleCompanySelect}
        />
    );
}
