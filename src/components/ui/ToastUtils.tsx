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
  // CREATE SUCCESS - Title: "Success", Message: "Entity has been successfully added!"
  added: (entity: string, compactView = false) => {
    toast.success("Success", {
      description: `${entity} has been successfully added!`,
      duration: 4000,
    });
  },

  // UPDATE/EDIT SUCCESS - Title: "Success", Message: "Entity has been successfully updated!"
  updated: (entity: string, compactView = false) => {
    toast.success("Success", {
      description: `${entity} has been successfully updated!`,
      duration: 4000,
    });
  },

  // DELETE/REMOVE SUCCESS - Title: "Success", Message: "Entity has been successfully deleted!"
  deleted: (entity: string, compactView = false) => {
    toast.success("Success", {
      description: `${entity} has been successfully deleted!`,
      duration: 4000,
    });
  },

  // BULK OPERATIONS
  bulkAdded: (entity: string, count: number, compactView = false) => {
    const plural = count === 1 ? entity : `${entity}s`;
    toast.success("Success", {
      description: `${count} ${plural} ${count === 1 ? 'has' : 'have'} been successfully added!`,
      duration: 4000,
    });
  },

  bulkUpdated: (entity: string, count: number, compactView = false) => {
    const plural = count === 1 ? entity : `${entity}s`;
    toast.success("Success", {
      description: `${count} ${plural} ${count === 1 ? 'has' : 'have'} been successfully updated!`,
      duration: 4000,
    });
  },

  bulkDeleted: (entity: string, count: number, compactView = false) => {
    const plural = count === 1 ? entity : `${entity}s`;
    toast.success("Success", {
      description: `${count} ${plural} ${count === 1 ? 'has' : 'have'} been successfully deleted!`,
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
      title: "Error",
      description: error || "An error occurred while saving. Please try again."
    }),

    deleteError: (error?: string) => showErrorToast({
      title: "Error",
      description: error || "An error occurred while deleting. Please try again."
    }),

    networkError: () => showErrorToast({
      title: "Error",
      description: "Unable to connect to server. Please check your connection."
    }),

    validationWarning: (message: string) => showWarningToast({
      title: "Warning",
      description: message
    }),

    unsavedChanges: () => showWarningToast({
      title: "Warning",
      description: "You have unsaved changes. Please save before continuing."
    }),

    infoUpdate: (message: string) => showInfoToast({
      title: "Information",
      description: message
    }),

    // Advanced toast utilities
    connectionIssue: () => showWarningToast({
      title: "Warning",
      description: "Connection is unstable. Some features may not work properly.",
      duration: 6000
    }),

    featureUpdate: (featureName: string) => showInfoToast({
      title: "Information",
      description: `${featureName} has been updated with new functionality.`,
      duration: 5000
    }),

    systemMaintenance: (startTime: string) => showWarningToast({
      title: "Warning",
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
    toast.error("Error", {
      description: error || "An error occurred while saving. Please try again."
    });
  },
  deleteError: (error?: string) => {
    toast.error("Error", {
      description: error || "An error occurred while deleting. Please try again."
    });
  },
  networkError: () => {
    toast.error("Error", {
      description: "Unable to connect to server. Please check your connection."
    });
  },
  validationWarning: (message: string) => {
    toast.warning("Warning", {
      description: message
    });
  },
  unsavedChanges: () => {
    toast.warning("Warning", {
      description: "You have unsaved changes. Please save before continuing."
    });
  },
  infoUpdate: (message: string) => {
    toast.info("Information", {
      description: message
    });
  },
  connectionIssue: () => {
    toast.warning("Warning", {
      description: "Connection is unstable. Some features may not work properly.",
      duration: 6000
    });
  },
  featureUpdate: (featureName: string) => {
    toast.info("Information", {
      description: `${featureName} has been updated with new functionality.`,
      duration: 5000
    });
  },
  systemMaintenance: (startTime: string) => {
    toast.warning("Warning", {
      description: `System maintenance will begin at ${startTime}. Please save your work.`,
      duration: 8000
    });
  }
};

export default toastUtils;