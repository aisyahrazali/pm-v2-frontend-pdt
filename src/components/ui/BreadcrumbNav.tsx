import { Home, Library } from 'lucide-react';
import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator
} from '../ui/breadcrumb';



type BreadcrumbItem = {
  label: string;
  href?: string;
  isIcon?: boolean;
};

type BreadcrumbNavProps = {
  items?: BreadcrumbItem[];
  separator?: string;
  onNavigate?: (href: string) => void;
};

export function BreadcrumbNav({ items, onNavigate }: BreadcrumbNavProps) {
  const location = useLocation();
  const navigate = useNavigate();
  let isAdminPath = window.location.href.split('/')[3] === '_admin_';
  console.log(location);


  const pathParts = location.pathname.split("/").filter(Boolean);

  // Filter out '_admin_' if it's an admin path
  const filteredParts = isAdminPath ? pathParts.filter(part => part !== '_admin_') : pathParts;

  const autoItems: BreadcrumbItem[] = filteredParts.map((part, idx) => {
    // Calculate the correct href including '_admin_' if it's an admin path
    const hrefParts = isAdminPath 
      ? ['_admin_', ...filteredParts.slice(0, idx + 1)]
      : filteredParts.slice(0, idx + 1);

    return {
      label: part.charAt(0).toUpperCase() + part.slice(1),
      href: "/" + hrefParts.join("/"),
    };
  });

  const breadcrumbs = items ?? autoItems;

  const handleNavigation = (href: string, event: React.MouseEvent) => {
    event.preventDefault();

    if (onNavigate) {
      onNavigate(href);
    } else {
      navigate(href);
    }
  };

  const handleHomeClick = (event: React.MouseEvent) => {
    event.preventDefault();
    
    const targetPath = isAdminPath ? '/_admin_/dashboard' : '/dashboard';

    if (onNavigate) {
      onNavigate(targetPath);
    } else {
      navigate(targetPath);
    }
  };


  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <button
            onClick={handleHomeClick}
            className="flex items-center text-gray-600 transition-colors cursor-pointer hover:text-blue-600"
            title="Go to Dashboard"
          >
            <Home className="w-4 h-4" />
          </button>
        </BreadcrumbItem>

        {breadcrumbs.map((item, index) => (
          <React.Fragment key={index}>
            <BreadcrumbSeparator />
            <BreadcrumbItem>
              {item.href ? (
                <BreadcrumbLink asChild>
                  <button
                    onClick={(e) => handleNavigation(item.href!, e)}
                    className="font-normal text-gray-600 transition-colors cursor-pointer hover:text-blue-600"
                  >
                    {item.isIcon ? (
                      <Library className="w-4 h-4" />
                    ) : (
                      item.label
                    )}
                  </button>
                </BreadcrumbLink>
              ) : (
                <BreadcrumbPage className="font-normal text-black">
                  {item.isIcon ? (
                    <Library className="w-4 h-4" />
                  ) : (
                    item.label
                  )}
                </BreadcrumbPage>
              )}
            </BreadcrumbItem>
          </React.Fragment>
        ))}
      </BreadcrumbList>
    </Breadcrumb>
  );
}