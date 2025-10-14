import { lazy } from 'react';
import { createBrowserRouter, Navigate } from 'react-router-dom';

import MinimalLayout from "../components/layouts/MinimalLayout";
import BounceEmailListPage from '../features/admin/BounceEmail/pages/BounceEmail.listPage';
import AdminDashboardPage from '../features/admin/Dashboard/pages/AdminDashboardPage';
import TemplateListPage from '../features/admin/Email/Template/pages/Template.listPage';
import LogEmailListPage from '../features/admin/LogEmail/pages/LogEmail.listPage';

import { MainLayout } from '../components/layouts/MainLayout';
import { AdminCompanyUserListPage } from '../features/admin/Company/pages/AdminCompanyUser.listPage';
import SecurityListPage from '../features/admin/Security/pages/Security.listPage';
import SystemSettingsPageWithTranslations from '../features/main/Settings/pages/SystemSettingsPageWithTranslations';
import AccountActivationPage from '../features/shared/Auth/pages/AccountActivation.indexPage';
import CreatePasswordPage from '../features/shared/Auth/pages/CreatePassword.indexPage';
import ForgotPasswordIndexPage from '../features/shared/Auth/pages/ForgotPassword.indexPage';
import OneTimePassword from '../features/shared/Auth/pages/OneTimePassword.indexPage';
import { SwitchProfile } from '../features/shared/Auth/pages/SwitchProfile';
import { NotFoundPage } from '../features/shared/Error/NotFoundPage';
import HealthPage from '../features/shared/Health/pages/HealthPage';
import AdminRoutes from './AdminRoute';
import ProtectedRoutes from './ProtectedRoutes';
import { SuspenseWrapper } from './SuspenseWrapper';


// Lazy load all pages
const SetProfile = lazy(() => import('../features/shared/Auth/pages/SetProfile'));
const DashboardIndexPage = lazy(() => import('../features/main/Dashboard/pages/Dashboard.indexPage'));
const LoginPage = lazy(() => import('../features/shared/Auth/pages/LoginPage'));
const RegisterPage = lazy(() => import('../features/shared/Auth/pages/RegisterPage'));
const SiteListPage = lazy(() => import('../features/main/Building/pages/Site.listPage'));
const PropertyListPage = lazy(() => import('../features/main/Building/pages/Property.listPage'));
const ZonePage = lazy(() => import('../features/main/Building/pages/ZonePage'));
const BlockPage = lazy(() => import('../features/main/Building/pages/BlockPage'));
const ResidentPage = lazy(() => import('../features/main/Building/pages/ResidentPage'));
const LevelListPage = lazy(() => import('../features/main/Building/pages/Level.listPage'));
const UnitPage = lazy(() => import('../features/main/Building/pages/Unit.listPage'));
const BuildingManagementPage = lazy(() => import('../features/main/Building/pages/BuildingManagementPage'));
const DeveloperManagementPage = lazy(() => import('../features/main/Developer/pages/DeveloperManagementPage'));
const KeyCollectionPage = lazy(() => import('../features/main/Developer/pages/KeyCollectionPage'));
const DefectManagementPage = lazy(() => import('../features/main/Developer/pages/DefectManagementPage'));
const DeveloperAppointmentPage = lazy(() => import('../features/main/Developer/pages/DeveloperAppointmentPage'));
const EPollingPage = lazy(() => import('../features/main/Management/pages/EPollingPage'));
const EInfoPage = lazy(() => import('../features/main/Management/pages/EInfoPage'));
const EFormPage = lazy(() => import('../features/main/Management/pages/EFormPage'));
const EDocumentPage = lazy(() => import('../features/main/Management/pages/EDocumentPage'));
const EContactPage = lazy(() => import('../features/main/Management/pages/EContactPage'));
const ManageFacilityPage = lazy(() => import('../features/main/Facility/pages/ManageFacilityPage'));
const BookingPage = lazy(() => import('../features/main/Facility/pages/BookingPage'));
const ManagementPage = lazy(() => import('../features/main/Management/pages/ManagementPage'));
const EmergencyEventHistoryPage = lazy(() => import('../features/main/Emergency/pages/EmergencyEventHistoryPage'));
const PanicButtonPage = lazy(() => import('../features/main/Emergency/pages/PanicButtonPage'));
const RollCallPage = lazy(() => import('../features/main/Emergency/pages/RollCallPage'));
const EmergencyManagementPage = lazy(() => import('../features/main/Emergency/pages/EmergencyManagementPage'));
const CommunityManagementPage = lazy(() => import('../features/main/Community/pages/CommunityManagementPage'));
const FeedbackInquiryPage = lazy(() => import('../features/main/Community/pages/FeedbackInquiryPage'));
const DiscussionPage = lazy(() => import('../features/main/Community/pages/DiscussionPage'));
const AdminPage = lazy(() => import('../features/main/User/pages/AdminPage'));
const AdminRolesPage = lazy(() => import('../features/main/User/pages/AdminRolesPage'));
const UserPage = lazy(() => import('../features/main/User/pages/UserPage'));
const UserRolesPage = lazy(() => import('../features/main/User/pages/UserRolesPage'));
const HierarchyPage = lazy(() => import('../features/main/User/pages/HierarchyPage'));
const AuditTrailsPage = lazy(() => import('../features/main/Reports/pages/AuditTrailsPage'));
const SecurityCallLogsPage = lazy(() => import('../features/main/Reports/pages/SecurityCallLogsPage'));
const GeneralReportsPage = lazy(() => import('../features/main/Reports/pages/GeneralReportsPage'));
const ReportsAnalyticsPage = lazy(() => import('../features/main/Reports/pages/ReportsAnalyticsPage'));
const GreetingMessagePage = lazy(() => import('../features/main/Settings/pages/GreetingMessagePage'));
const ModuleSettingsPage = lazy(() => import('../features/main/Settings/pages/ModuleSettingsPage'));
const WorkPublicHolidaysPage = lazy(() => import('../features/main/Settings/pages/WorkPublicHolidaysPage'));
const EventManagementPage = lazy(() => import('../features/main/Event/pages/EventManagementPage'));
const SystemSettingsPage = lazy(() => import('../features/main/Settings/pages/SystemSettingsPage'));
const PostListPage = lazy(() => import("../features/main/1-post-testing/pages/PostListPage"));
const PostCreatePage = lazy(() => import("../features/main/1-post-testing/pages/PostCreatePage"));
const PostEditPage = lazy(() => import("../features/main/1-post-testing/pages/PostEditPage"));
const PostShowPage = lazy(() => import("../features/main/1-post-testing/pages/PostShowPage"));
const WelcomePage = lazy(() => import('../features/shared/Welcome/pages/WelcomePage'));
const EBillingDashboardPage = lazy(() => import('../features/main/EBilling/pages/EBillingDashboardPage'));
const TenantsPage = lazy(() => import('../features/main/Tenants/pages/TenantsPage'));
const VisitorDashboardPage = lazy(() => import('../features/main/Visitors/pages/VisitorDashboardPage'));
const AccessControlPage = lazy(() => import('../features/main/AccessControl/pages/AccessControlPage'));
const MaintenancePage = lazy(() => import('../features/main/Maintenance/pages/MaintenancePage'));
const CommercialPage = lazy(() => import('../features/main/Commercial/pages/CommercialPage'));
const ParkingPage = lazy(() => import('../features/main/Parking/pages/ParkingPage'));
const LibraryDashboardPage = lazy(() => import('../features/main/Library/pages/LibraryDashboardPage'));
const HRServicesPage = lazy(() => import('../features/main/HR/pages/HRServicesPage'));
const AnalyticsMarketingPage = lazy(() => import('../features/main/Analytics/pages/AnalyticsMarketingPage'));

// const AdminLoginPage = lazy(() => import('../features/shared/Auth/pages/AdminLoginPage'));
const ModuleSettingsListPage = lazy(() => import('../features/admin/ModuleSettings/pages/ModuleSettings.listPage'));
const AdminBuildingListPage = lazy(() => import('../features/admin/AuditTrail/pages/AuditTrail.listPage'));
const AdminAdminListPage = lazy(() => import('../features/admin/AdminAndUser/pages/AdminAndUser.listPage'));
const CompanyListPage = lazy(() => import('../features/admin/Company/pages/Company.ListPage'));



export const router = createBrowserRouter([



    // Minimal layout for public routes
    {
        element: <MinimalLayout />,
        children: [
            //test api
            {
                path: "/test/health",
                element: (
                    <SuspenseWrapper>
                        <HealthPage />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "",
                element: <Navigate to="login" replace />
            },
            {
                path: "login",
                element: (
                    <SuspenseWrapper>
                        <LoginPage />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "forgot-password",
                element: (
                    <SuspenseWrapper>
                        <ForgotPasswordIndexPage />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "one-time-password",
                element: (
                    <SuspenseWrapper>
                        <OneTimePassword />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "account-activation",
                element: (
                    <SuspenseWrapper>
                        <AccountActivationPage />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "create-password",
                element: (
                    <SuspenseWrapper>
                        <CreatePasswordPage />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "register",
                element: (
                    <SuspenseWrapper>
                        <RegisterPage />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "welcome",
                element: (
                    <SuspenseWrapper>
                        <WelcomePage />
                    </SuspenseWrapper>
                ),
            },
            {
                path: "_admin_",
                element: <Navigate to="/login" replace />
            },
            // {
            //     path: "_admin_/login",
            //     element: (
            //         <SuspenseWrapper>
            //             <AdminLoginPage />
            //         </SuspenseWrapper>
            //     ),
            // },
        ],
    },

    // Main Portal routes
    {
        element: <ProtectedRoutes />,
        children: [
            {
                element: <MainLayout />,
                children: [
                    {
                        path: "dashboard",
                        element: (
                            <SuspenseWrapper>
                                <DashboardIndexPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "post",
                        element: (
                            <SuspenseWrapper>
                                <PostListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "post/create",
                        element: (
                            <SuspenseWrapper>
                                <PostCreatePage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "post/edit/:id",
                        element: (
                            <SuspenseWrapper>
                                <PostEditPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "post/show/:id",
                        element: (
                            <SuspenseWrapper>
                                <PostShowPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "building",
                        element: (
                            <SuspenseWrapper>
                                <BuildingManagementPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "building/site",
                        element: (
                            <SuspenseWrapper>
                                <SiteListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "building/property",
                        element: (
                            <SuspenseWrapper>
                                <PropertyListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "building/level",
                        element: (
                            <SuspenseWrapper>
                                <LevelListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "building/unit",
                        element: (
                            <SuspenseWrapper>
                                <UnitPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "building/block",
                        element: (
                            <SuspenseWrapper>
                                <BlockPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "building/zone",
                        element: (
                            <SuspenseWrapper>
                                <ZonePage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "building/resident",
                        element: (
                            <SuspenseWrapper>
                                <ResidentPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "developer",
                        element: (
                            <SuspenseWrapper>
                                <DeveloperManagementPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "developer/key-collection",
                        element: (
                            <SuspenseWrapper>
                                <KeyCollectionPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "developer/defect-management",
                        element: (
                            <SuspenseWrapper>
                                <DefectManagementPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "developer/developer-appointment",
                        element: (
                            <SuspenseWrapper>
                                <DeveloperAppointmentPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "management",
                        element: (
                            <SuspenseWrapper>
                                <ManagementPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "management/e-info",
                        element: (
                            <SuspenseWrapper>
                                <EInfoPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "management/e-contact",
                        element: (
                            <SuspenseWrapper>
                                <EContactPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "management/e-document",
                        element: (
                            <SuspenseWrapper>
                                <EDocumentPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "management/e-form",
                        element: (
                            <SuspenseWrapper>
                                <EFormPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "management/e-polling",
                        element: (
                            <SuspenseWrapper>
                                <EPollingPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "facility",
                        element: (
                            <SuspenseWrapper>
                                <ManageFacilityPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "facility/manage-facility",
                        element: (
                            <SuspenseWrapper>
                                <ManageFacilityPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "facility/booking",
                        element: (
                            <SuspenseWrapper>
                                <BookingPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "event",
                        element: (
                            <SuspenseWrapper>
                                <EventManagementPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "emergency",
                        element: (
                            <SuspenseWrapper>
                                <EmergencyManagementPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "emergency/roll-call",
                        element: (
                            <SuspenseWrapper>
                                <RollCallPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "emergency/emergency-event-history",
                        element: (
                            <SuspenseWrapper>
                                <EmergencyEventHistoryPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "emergency/panic-button",
                        element: (
                            <SuspenseWrapper>
                                <PanicButtonPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "community",
                        element: (
                            <SuspenseWrapper>
                                <CommunityManagementPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "community/feedback-inquiry",
                        element: (
                            <SuspenseWrapper>
                                <FeedbackInquiryPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "community/discussion",
                        element: (
                            <SuspenseWrapper>
                                <DiscussionPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "role/admin",
                        element: (
                            <SuspenseWrapper>
                                <AdminPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "role/admin-roles",
                        element: (
                            <SuspenseWrapper>
                                <AdminRolesPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "role/user",
                        element: (
                            <SuspenseWrapper>
                                <UserPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "role/user-roles",
                        element: (
                            <SuspenseWrapper>
                                <UserRolesPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "role/hierarchy",
                        element: (
                            <SuspenseWrapper>
                                <HierarchyPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "reports",
                        element: (
                            <SuspenseWrapper>
                                <ReportsAnalyticsPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "reports/reports-analytics",
                        element: (
                            <SuspenseWrapper>
                                <ReportsAnalyticsPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "reports/general-reports",
                        element: (
                            <SuspenseWrapper>
                                <GeneralReportsPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "reports/audit-trails",
                        element: (
                            <SuspenseWrapper>
                                <AuditTrailsPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "reports/security-call-logs",
                        element: (
                            <SuspenseWrapper>
                                <SecurityCallLogsPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: 'settings',
                        element: (
                            <SuspenseWrapper>
                                <SystemSettingsPageWithTranslations />
                            </SuspenseWrapper>
                        )
                    },
                    {
                        path: "settings/system-settings",
                        element: (
                            <SuspenseWrapper>
                                <SystemSettingsPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "settings/greeting-message",
                        element: (
                            <SuspenseWrapper>
                                <GreetingMessagePage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "settings/module-settings",
                        element: (
                            <SuspenseWrapper>
                                <ModuleSettingsPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "settings/work-public-holidays",
                        element: (
                            <SuspenseWrapper>
                                <WorkPublicHolidaysPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "e-billing",
                        element: (
                            <SuspenseWrapper>
                                <EBillingDashboardPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "tenants",
                        element: (
                            <SuspenseWrapper>
                                <TenantsPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "visitors",
                        element: (
                            <SuspenseWrapper>
                                <VisitorDashboardPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "access-control",
                        element: (
                            <SuspenseWrapper>
                                <AccessControlPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "maintenance",
                        element: (
                            <SuspenseWrapper>
                                <MaintenancePage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "commercial",
                        element: (
                            <SuspenseWrapper>
                                <CommercialPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "parking",
                        element: (
                            <SuspenseWrapper>
                                <ParkingPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "library",
                        element: (
                            <SuspenseWrapper>
                                <LibraryDashboardPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "hr",
                        element: (
                            <SuspenseWrapper>
                                <HRServicesPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "analytics",
                        element: (
                            <SuspenseWrapper>
                                <AnalyticsMarketingPage />
                            </SuspenseWrapper>
                        ),
                    },
                ],
            },
            {
                element: <MinimalLayout />,
                children: [
                    {
                        path: "switch-account",
                        element: (
                            <SuspenseWrapper>
                                <SwitchProfile />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "set-profile",
                        element: (
                            <SuspenseWrapper>
                                <SetProfile />
                            </SuspenseWrapper>
                        ),
                    },
                ],
            }
        ],
    },

    // Admin Portal routes

    {
        element: <AdminRoutes />,
        children: [
            {
                element: <MainLayout />,
                children: [

                    {
                        path: "_admin_/dashboard",
                        element: (
                            <SuspenseWrapper>
                                <AdminDashboardPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "_admin_/company",
                        element: (
                            <SuspenseWrapper>
                                <CompanyListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "_admin_/building/company/:companyId/users",
                        element: (
                            <SuspenseWrapper>
                                <AdminCompanyUserListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "_admin_/company/admin-&-user",
                        element: (
                            <SuspenseWrapper>
                                <AdminAdminListPage />
                            </SuspenseWrapper>
                        ),
                    },

                    {
                        path: "_admin_/company/module-settings",
                        element: (
                            <SuspenseWrapper>
                                <ModuleSettingsListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "_admin_/security",
                        element: (
                            <SuspenseWrapper>
                                <SecurityListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "_admin_/email/template",
                        element: (
                            <SuspenseWrapper>
                                <TemplateListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "_admin_/email/log-email",
                        element: (
                            <SuspenseWrapper>
                                <LogEmailListPage />
                            </SuspenseWrapper>
                        ),
                    },
                    {
                        path: "_admin_/email/bounce-email",
                        element: (
                            <SuspenseWrapper>
                                <BounceEmailListPage />
                            </SuspenseWrapper>
                        )
                    },
                    {
                        path: "_admin_/audit-log",
                        element: (
                            <SuspenseWrapper>
                                <AdminBuildingListPage />
                            </SuspenseWrapper>
                        )
                    },

                    // {
                    //     // Building Dashboard
                    //     path: "_admin_/building",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <BuildingDashboard />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     // Site Management Routes
                    //     path: "_admin_/building/site",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <SiteManagementPage />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     path: "_admin_/building/site/:siteId",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <SiteDetailPage />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     // Property Management Routes
                    //     path: "_admin_/building/property",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <PropertyManagementPage />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     path: "_admin_/building/property/:propertyId",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <PropertyDetailPage />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     // Level Management Routes
                    //     path: "_admin_/building/level",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <LevelManagementPage />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     path: "_admin_/building/level/:levelId",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <LevelDetailPage />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     path: "_admin_/building/level-type-management",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <LevelTypeManagement />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     // Unit Management Routes
                    //     path: "_admin_/building/unit",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <UnitManagementPage />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     path: "_admin_/building/unit/:unitId",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <UnitDetailPage />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     path: "_admin_/building/unit-template-configuration",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <UnitTemplateConfigurationPage />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     // Configuration Routes
                    //     path: "_admin_/building/cost-center-configuration",
                    //     element: (
                    //         <SuspenseWrapper>
                    //             <CostCenterConfiguration />
                    //         </SuspenseWrapper>
                    //     )
                    // },
                    // {
                    //     // Legacy route mapping for backward compatibility
                    //     path: "_admin_/building/building-site",
                    //     element: <Navigate to="/_admin_/building/sites" replace />
                    // },
                    // {
                    //     path: "_admin_/building/building-site-detail",
                    //     element: <Navigate to="/_admin_/building/sites" replace />
                    // },
                    // {
                    //     path: "_admin_/building/property",
                    //     element: <Navigate to="/_admin_/building/properties" replace />
                    // },
                    // {
                    //     path: "_admin_/building/property-detail",
                    //     element: <Navigate to="/_admin_/building/properties" replace />
                    // },
                    // {
                    //     path: "_admin_/building/level",
                    //     element: <Navigate to="/_admin_/building/levels" replace />
                    // },
                    // {
                    //     path: "_admin_/building/level-detail",
                    //     element: <Navigate to="/_admin_/building/levels" replace />
                    // },
                    // {
                    //     path: "_admin_/building/unit",
                    //     element: <Navigate to="/_admin_/building/units" replace />
                    // },
                    // {
                    //     path: "_admin_/building/unit-detail",
                    //     element: <Navigate to="/_admin_/building/units" replace />
                    // },
                ]
            },

        ]
    },
    // Catch-all route for 404 errors
    {
        path: "*",
        element: <NotFoundPage />,
    },
]);


