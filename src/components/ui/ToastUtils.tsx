import { toast } from "sonner";

export interface ToastOptions {
  title: string;
  description?: string;
  duration?: number;
}

// Enhanced toast options with additional properties
export interface EnhancedToastOptions extends ToastOptions {
  action?: {
    label: string;
    onClick: () => void;
  };
  dismissible?: boolean;
}

// ========================================
// STANDARDIZED CRUD SUCCESS MESSAGES
// Following System Guidelines for CRUD Operations
// ========================================

/**
 * Standardized CRUD success message functions
 * Following guidelines:
 * - {Entity} = singular, capitalized (e.g., "Site", "User", "Lease")
 * - {entity} = lowercase for sentence flow in the body
 * - Keep messages short (max 2 lines for body)
 * - Always use positive confirmation tone
 * - Body text is optional for compact views
 */

// ADD/CREATE Operations
export const crudToast = {
  // CREATE SUCCESS - "Entity added successfully!"
  added: (entity: string, compactView = false) => {
    toast.success(`${entity} added successfully!`, {
      description: compactView ? undefined : `The new ${entity.toLowerCase()} has been added with the latest information.`,
      duration: 4000,
    });
  },

  // UPDATE/EDIT SUCCESS - "Entity updated successfully!"
  updated: (entity: string, compactView = false) => {
    toast.success(`${entity} updated successfully!`, {
      description: compactView ? undefined : `${entity} has been updated with the latest information.`,
      duration: 4000,
    });
  },

  // DELETE/REMOVE SUCCESS - "Entity deleted successfully!"
  deleted: (entity: string, compactView = false) => {
    toast.success(`${entity} deleted successfully!`, {
      description: compactView ? undefined : `The selected ${entity.toLowerCase()} has been removed from the system.`,
      duration: 4000,
    });
  },

  // BULK OPERATIONS
  bulkAdded: (entity: string, count: number, compactView = false) => {
    const plural = count === 1 ? entity : `${entity}s`;
    toast.success(`${count} ${plural} added successfully!`, {
      description: compactView ? undefined : `${count} new ${plural.toLowerCase()} have been added with the latest information.`,
      duration: 4000,
    });
  },

  bulkUpdated: (entity: string, count: number, compactView = false) => {
    const plural = count === 1 ? entity : `${entity}s`;
    toast.success(`${count} ${plural} updated successfully!`, {
      description: compactView ? undefined : `${count} ${plural.toLowerCase()} have been updated with the latest information.`,
      duration: 4000,
    });
  },

  bulkDeleted: (entity: string, count: number, compactView = false) => {
    const plural = count === 1 ? entity : `${entity}s`;
    toast.success(`${count} ${plural} deleted successfully!`, {
      description: compactView ? undefined : `The selected ${count} ${plural.toLowerCase()} have been removed from the system.`,
      duration: 4000,
    });
  },

  // COMMON ENTITIES - Pre-configured for consistency
  site: {
    added: (compactView = false) => crudToast.added("Site", compactView),
    updated: (compactView = false) => crudToast.updated("Site", compactView),
    deleted: (compactView = false) => crudToast.deleted("Site", compactView),
  },

  property: {
    added: (compactView = false) => crudToast.added("Property", compactView),
    updated: (compactView = false) => crudToast.updated("Property", compactView),
    deleted: (compactView = false) => crudToast.deleted("Property", compactView),
  },

  level: {
    added: (compactView = false) => crudToast.added("Level", compactView),
    updated: (compactView = false) => crudToast.updated("Level", compactView),
    deleted: (compactView = false) => crudToast.deleted("Level", compactView),
  },

  unit: {
    added: (compactView = false) => crudToast.added("Unit", compactView),
    updated: (compactView = false) => crudToast.updated("Unit", compactView),
    deleted: (compactView = false) => crudToast.deleted("Unit", compactView),
  },

  user: {
    added: (compactView = false) => crudToast.added("User", compactView),
    updated: (compactView = false) => crudToast.updated("User", compactView),
    deleted: (compactView = false) => crudToast.deleted("User", compactView),
  },

  lease: {
    added: (compactView = false) => crudToast.added("Lease", compactView),
    updated: (compactView = false) => crudToast.updated("Lease", compactView),
    deleted: (compactView = false) => crudToast.deleted("Lease", compactView),
  },

  tenant: {
    added: (compactView = false) => crudToast.added("Tenant", compactView),
    updated: (compactView = false) => crudToast.updated("Tenant", compactView),
    deleted: (compactView = false) => crudToast.deleted("Tenant", compactView),
  },

  resident: {
    added: (compactView = false) => crudToast.added("Resident", compactView),
    updated: (compactView = false) => crudToast.updated("Resident", compactView),
    deleted: (compactView = false) => crudToast.deleted("Resident", compactView),
  },

  facility: {
    added: (compactView = false) => crudToast.added("Facility", compactView),
    updated: (compactView = false) => crudToast.updated("Facility", compactView),
    deleted: (compactView = false) => crudToast.deleted("Facility", compactView),
  },

  booking: {
    added: (compactView = false) => crudToast.added("Booking", compactView),
    updated: (compactView = false) => crudToast.updated("Booking", compactView),
    deleted: (compactView = false) => crudToast.deleted("Booking", compactView),
  }
};

// Hook to use toast functions
export function useToast() {
  const showSuccessToast = (options: EnhancedToastOptions) => {
    toast.success(options.title, {
      description: options.description,
      duration: options.duration,
      action: options.action,
    });
  };

  const showErrorToast = (options: EnhancedToastOptions) => {
    toast.error(options.title, {
      description: options.description,
      duration: options.duration ?? 5000,
      action: options.action,
    });
  };

  const showWarningToast = (options: EnhancedToastOptions) => {
    toast.warning(options.title, {
      description: options.description,
      duration: options.duration ?? 4500,
      action: options.action,
    });
  };

  const showInfoToast = (options: EnhancedToastOptions) => {
    toast.info(options.title, {
      description: options.description,
      duration: options.duration,
      action: options.action,
    });
  };

  // Convenience functions for common scenarios
  return {
    success: showSuccessToast,
    error: showErrorToast,
    warning: showWarningToast,
    info: showInfoToast,

    // STANDARDIZED CRUD OPERATIONS
    crud: crudToast,

    // Legacy functions - Updated to use standardized messages
    saveSuccess: (itemName = "Item") => crudToast.updated(itemName),
    deleteSuccess: (itemName = "Item") => crudToast.deleted(itemName),
    updateSuccess: (itemName = "Item") => crudToast.updated(itemName),
    createSuccess: (itemName = "Item") => crudToast.added(itemName),

    saveError: (error?: string) => showErrorToast({
      title: "Save Failed",
      description: error || "An error occurred while saving. Please try again."
    }),

    deleteError: (error?: string) => showErrorToast({
      title: "Delete Failed",
      description: error || "An error occurred while deleting. Please try again."
    }),

    networkError: () => showErrorToast({
      title: "Network Error",
      description: "Unable to connect to server. Please check your connection."
    }),

    validationWarning: (message: string) => showWarningToast({
      title: "Validation Warning",
      description: message
    }),

    unsavedChanges: () => showWarningToast({
      title: "Unsaved Changes",
      description: "You have unsaved changes. Please save before continuing."
    }),

    infoUpdate: (message: string) => showInfoToast({
      title: "Information",
      description: message
    }),

    // Advanced toast utilities
    connectionIssue: () => showWarningToast({
      title: "Connection Issue",
      description: "Connection is unstable. Some features may not work properly.",
      duration: 6000
    }),

    featureUpdate: (featureName: string) => showInfoToast({
      title: "Feature Update",
      description: `${featureName} has been updated with new functionality.`,
      duration: 5000
    }),

    systemMaintenance: (startTime: string) => showWarningToast({
      title: "Scheduled Maintenance",
      description: `System maintenance will begin at ${startTime}. Please save your work.`,
      duration: 8000
    })
  };
}

// Legacy global toastUtils object for backward compatibility - Updated with standardized messages
export const toastUtils = {
  success: (options: EnhancedToastOptions) => {
    toast.success(options.title, {
      description: options.description,
      duration: options.duration,
    });
  },
  error: (options: EnhancedToastOptions) => {
    toast.error(options.title, {
      description: options.description,
      duration: options.duration ?? 5000,
    });
  },
  warning: (options: EnhancedToastOptions) => {
    toast.warning(options.title, {
      description: options.description,
      duration: options.duration ?? 4500,
    });
  },
  info: (options: EnhancedToastOptions) => {
    toast.info(options.title, {
      description: options.description,
      duration: options.duration,
    });
  },

  // STANDARDIZED CRUD OPERATIONS
  crud: crudToast,

  // Updated legacy functions to use standardized messages
  saveSuccess: (itemName = "Item") => crudToast.updated(itemName),
  deleteSuccess: (itemName = "Item") => crudToast.deleted(itemName),
  updateSuccess: (itemName = "Item") => crudToast.updated(itemName),
  createSuccess: (itemName = "Item") => crudToast.added(itemName),

  saveError: (error?: string) => {
    toast.error("Save Failed", {
      description: error || "An error occurred while saving. Please try again."
    });
  },
  deleteError: (error?: string) => {
    toast.error("Delete Failed", {
      description: error || "An error occurred while deleting. Please try again."
    });
  },
  networkError: () => {
    toast.error("Network Error", {
      description: "Unable to connect to server. Please check your connection."
    });
  },
  validationWarning: (message: string) => {
    toast.warning("Validation Warning", {
      description: message
    });
  },
  unsavedChanges: () => {
    toast.warning("Unsaved Changes", {
      description: "You have unsaved changes. Please save before continuing."
    });
  },
  infoUpdate: (message: string) => {
    toast.info("Information", {
      description: message
    });
  },
  connectionIssue: () => {
    toast.warning("Connection Issue", {
      description: "Connection is unstable. Some features may not work properly.",
      duration: 6000
    });
  },
  featureUpdate: (featureName: string) => {
    toast.info("Feature Update", {
      description: `${featureName} has been updated with new functionality.`,
      duration: 5000
    });
  },
  systemMaintenance: (startTime: string) => {
    toast.warning("Scheduled Maintenance", {
      description: `System maintenance will begin at ${startTime}. Please save your work.`,
      duration: 8000
    });
  }
};

export default toastUtils;