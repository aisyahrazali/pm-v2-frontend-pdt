import React, { useState, useEffect, useRef } from "react";
import { Button } from "../../../../components/ui/button";
import {
  X,
  Download,
  Upload,
  FileText,
  CheckCircle,
  Loader2,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Lock,
  Check,
} from "lucide-react";
import { Alert, AlertDescription } from "../../../../components/ui/alert";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
  TooltipProvider
} from "../../../../components/ui/tooltip";

interface ImportDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (importData: ImportFormData) => void;
  size?: "40%" | "55%";
  title?: string;
  description?: string;
  showOverlay?: boolean;
  importType?: "Employee" | "Tenant" | "Resident" | "Occupant";
}

interface ImportFormData {
  file: File | null;
  fileName: string;
  fileSize: number;
  importType: string;
}

interface ValidationResult {
  isValid: boolean;
  errors: ValidationError[];
  warnings: ValidationWarning[];
  summary: {
    totalRows: number;
    validRows: number;
    invalidRows: number;
    headers: string[];
    expectedHeaders: string[];
    detectedImportType?: string;
    headerMatchPercentage: number;
    isEmpty: boolean;
    rawDataRows: number;
  };
  rowErrors: RowValidationError[];
  systemErrors: SystemValidationError[];
}

interface ValidationError {
  type:
    | "header"
    | "required_field"
    | "data_type"
    | "format"
    | "import_type"
    | "empty_file";
  message: string;
  row?: number;
  column?: string;
  severity: "error" | "warning";
  suggestion?: string;
}

interface ValidationWarning {
  type: "optional_field" | "format_suggestion" | "data_hint";
  message: string;
  row?: number;
  column?: string;
}

interface RowValidationError {
  rowNumber: number;
  errors: Array<{
    column: string;
    reason: string;
    severity: "error" | "warning";
    value?: string;
  }>;
}

interface SystemValidationError {
  rowNo: number;
  fieldValue: string;
  reason: string;
  severity: "error" | "warning";
}

export function ImportDrawer({
  isOpen,
  onClose,
  onImport,
  size = "55%",
  title = "Bulk Import",
  description = "Download the Excel template, fill in your data, and upload the completed file.",
  showOverlay = true,
  importType = "Employee",
}: ImportDrawerProps) {
  // Step management
  const [currentStep, setCurrentStep] = useState(1);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Step sections data
  const sidebarSections = [
    {
      id: 1,
      step: 1,
      label: "Import File",
      isRequired: true,
    },
    {
      id: 2,
      step: 2,
      label: "File Validation",
      isRequired: true,
    },
  ];

  const toggleSidebar = () => {
    setSidebarCollapsed(!sidebarCollapsed);
  };

  const [formData, setFormData] = useState<ImportFormData>({
    file: null,
    fileName: "",
    fileSize: 0,
    importType: importType,
  });

  // Button states and countdown
  const [buttonState, setButtonState] = useState<
    "idle" | "creating" | "created"
  >("idle");
  const [uploadProgress, setUploadProgress] = useState(0);
  const [countdown, setCountdown] = useState(3);
  const countdownIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // File upload state
  const [dragActive, setDragActive] = useState(false);

  // Validation state
  const [validationResult, setValidationResult] =
    useState<ValidationResult | null>(null);
  const [isValidating, setIsValidating] = useState(false);
  const [validationStep, setValidationStep] = useState<"none" | "validating" | "completed">("none");
  const [showAllIssues, setShowAllIssues] = useState(false);

  // Get expected headers for validation based on import type
  const getExpectedHeaders = React.useCallback(
    (type: string): string[] => {
      const headers = {
        Employee: [
          "Employee Name",
          "ID Type",
          "ID Number",
          "Email",
          "Phone",
          "System Role",
          "Organization Group (Division)",
          "Organization Group (Department)",
        ],
        Tenant: [
          "Tenant Type",
          "Entity Type",
          "Status",
          "Full Name / Business Name",
          "ID Type",
          "ID Number",
          "System Role",
          "Access Role",
          "Master Tenant Name",
          "Email",
          "Phone",
          "Billing Address / Registered Address",
          "TIN / Registration Number",
          "SST Registration Number",
        ],
        Resident: [
          "Name",
          "ID Type",
          "ID Number",
          "Email",
          "Phone",
          "System Role",
          "Access Group",
          "Property Units",
        ],
        Occupant: [
          "Occupant Type",
          "Name",
          "Property Units",
          "Phone",
          "Email",
          "ID Type",
          "ID Number",
          "Relationship",
          "Date of Birth",
          "Emergency Contact",
          "Emergency Phone",
          "Position",
          "Agency",
          "Work Schedule",
          "Salary",
          "Company Name",
          "Service Type",
          "Contact Person",
          "Business License",
          "Access Schedule",
          "Pet Type",
          "Breed",
          "Registration Number",
          "Vaccination Status",
          "Sterilization Status",
          "Vet Contact",
          "Notes",
        ],
      };

      return (
        headers[type as keyof typeof headers] ||
        headers.Employee
      );
    },
    [],
  );

  // Get required fields based on import type
  const getRequiredFields = React.useCallback(
    (type: string): string[] => {
      const required = {
        Employee: [
          "Employee Name",
          "ID Type",
          "ID Number",
          "Email",
          "Phone",
          "System Role",
          "Organization Group (Division)",
        ],
        Tenant: [
          "Tenant Type",
          "Entity Type",
          "Status",
          "System Role",
          "Access Role",
        ],
        Resident: [
          "Name",
          "ID Type",
          "ID Number",
          "Email",
          "Phone",
          "System Role",
          "Access Group",
          "Property Units",
        ],
        Occupant: ["Occupant Type", "Name", "Property Units"],
      };

      return (
        required[type as keyof typeof required] ||
        required.Employee
      );
    },
    [],
  );

  // Detect import type based on headers
  const detectImportType = React.useCallback(
    (headers: string[]): { type: string; confidence: number } => {
      const allTypes = [
        "Employee",
        "Tenant",
        "Resident",
        "Occupant",
      ];
      const scores = allTypes.map((type) => {
        const expectedHeaders = getExpectedHeaders(type);
        const matches = headers.filter((header) =>
          expectedHeaders.some(
            (expected) =>
              expected.toLowerCase().trim() ===
              header.toLowerCase().trim(),
          ),
        ).length;
        return {
          type,
          confidence: (matches / expectedHeaders.length) * 100,
        };
      });

      scores.sort((a, b) => b.confidence - a.confidence);
      return scores[0];
    },
    [getExpectedHeaders],
  );

  // Enhanced CSV parsing
  const parseCSV = React.useCallback(
    (content: string): string[][] => {
      if (!content || !content.trim()) {
        return [];
      }

      const lines = content.split(/\r?\n/);
      const rows: string[][] = [];

      lines.forEach((line) => {
        const result = [];
        let current = "";
        let inQuotes = false;

        for (let i = 0; i < line.length; i++) {
          const char = line[i];
          if (char === '"') {
            inQuotes = !inQuotes;
          } else if (char === "," && !inQuotes) {
            result.push(current.trim());
            current = "";
          } else {
            current += char;
          }
        }
        result.push(current.trim());

        if (
          result.some((cell) => cell.length > 0) ||
          rows.length === 0
        ) {
          rows.push(result);
        }
      });

      return rows;
    },
    [],
  );

  // Check if a row is empty
  const isRowEmpty = React.useCallback(
    (row: string[]): boolean => {
      return row.every((cell) => !cell || cell.trim() === "");
    },
    [],
  );

  // Validation functions
  const validateEmail = React.useCallback(
    (email: string): boolean => {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      return emailRegex.test(email);
    },
    [],
  );

  const validatePhone = React.useCallback(
    (phone: string): boolean => {
      const phoneRegex = /^(\+?6?01[0-46-9]-*[0-9]{7,8}|\+?6?0[2-9]-*[0-9]{7,8})$/;
      return phoneRegex.test(phone.replace(/[\s-]/g, ""));
    },
    [],
  );

  const validateIdNumber = React.useCallback(
    (idType: string, idNumber: string): boolean => {
      if (!idNumber) return false;

      switch (idType?.toLowerCase()) {
        case "ic number (mykad)":
          return /^\d{6}-?\d{2}-?\d{4}$/.test(
            idNumber.replace(/[\s-]/g, ""),
          );
        case "passport":
          return /^[A-Z0-9]{6,9}$/i.test(idNumber);
        case "work permit":
          return /^[A-Z]{2}\d{7,8}$/i.test(idNumber);
        case "business license":
          return /^[A-Z0-9]{10,15}$/i.test(idNumber);
        default:
          return idNumber.length >= 6;
      }
    },
    [],
  );

  // Convert row errors to system format
  const convertToSystemErrors = React.useCallback(
    (
      rowErrors: RowValidationError[],
      errors: ValidationError[],
    ): SystemValidationError[] => {
      const systemErrors: SystemValidationError[] = [];
      const seenErrors = new Set<string>();

      rowErrors.forEach((rowError) => {
        rowError.errors.forEach((error) => {
          const errorKey = `${rowError.rowNumber}-${error.column}-${error.reason}`;
          if (!seenErrors.has(errorKey)) {
            systemErrors.push({
              rowNo: rowError.rowNumber,
              fieldValue: error.value || error.column,
              reason: error.reason,
              severity: error.severity,
            });
            seenErrors.add(errorKey);
          }
        });
      });

      errors.forEach((error) => {
        if (error.row && error.column) {
          const cleanedReason = error.message.replace(`Row ${error.row}: `, "");
          const errorKey = `${error.row}-${error.column}-${cleanedReason}`;

          if (!seenErrors.has(errorKey)) {
            systemErrors.push({
              rowNo: error.row,
              fieldValue: error.column,
              reason: cleanedReason,
              severity: error.severity,
            });
            seenErrors.add(errorKey);
          }
        }
      });

      return systemErrors.sort((a, b) => {
        if (a.rowNo !== b.rowNo) {
          return a.rowNo - b.rowNo;
        }
        if (a.severity !== b.severity) {
          return a.severity === 'error' ? -1 : 1;
        }
        return 0;
      });
    },
    [],
  );

  // Enhanced file content validation
  const validateFileContent = React.useCallback(
    async (file: File): Promise<ValidationResult> => {
      return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
          const content = e.target?.result as string;

          const rows = parseCSV(content);

          if (rows.length === 0) {
            resolve({
              isValid: false,
              errors: [
                {
                  type: "empty_file",
                  message: "File is completely empty or contains no valid data",
                  severity: "error",
                },
              ],
              warnings: [],
              summary: {
                totalRows: 0,
                validRows: 0,
                invalidRows: 0,
                headers: [],
                expectedHeaders: getExpectedHeaders(importType),
                headerMatchPercentage: 0,
                isEmpty: true,
                rawDataRows: 0,
              },
              rowErrors: [],
              systemErrors: [],
            });
            return;
          }

          const headers = rows[0];
          const allDataRows = rows.slice(1);
          const nonEmptyDataRows = allDataRows.filter((row) => !isRowEmpty(row));

          const expectedHeaders = getExpectedHeaders(importType);
          const requiredFields = getRequiredFields(importType);

          const isEmpty = nonEmptyDataRows.length === 0;
          const detectedType = detectImportType(headers);

          const errors: ValidationError[] = [];
          const warnings: ValidationWarning[] = [];
          const rowErrors: RowValidationError[] = [];

          const headerMatches = headers.filter((header) =>
            expectedHeaders.some(
              (expected) =>
                expected.toLowerCase().trim() ===
                header.toLowerCase().trim(),
            ),
          ).length;
          const headerMatchPercentage = (headerMatches / expectedHeaders.length) * 100;

          if (isEmpty) {
            if (headerMatchPercentage >= 50) {
              errors.push({
                type: "empty_file",
                message: "File contains only column headers with no data rows",
                severity: "error",
                suggestion: "Please add your data below the header row.",
              });
            } else {
              errors.push({
                type: "empty_file",
                message: "File appears to be empty or contains invalid headers",
                severity: "error",
                suggestion: "Please download the correct template and add data.",
              });
            }

            resolve({
              isValid: false,
              errors,
              warnings,
              summary: {
                totalRows: 0,
                validRows: 0,
                invalidRows: 0,
                headers,
                expectedHeaders,
                detectedImportType: detectedType.type,
                headerMatchPercentage: Math.round(headerMatchPercentage),
                isEmpty: true,
                rawDataRows: allDataRows.length,
              },
              rowErrors: [],
              systemErrors: [],
            });
            return;
          }

          if (headerMatchPercentage < 50) {
            errors.push({
              type: "import_type",
              message: "Invalid column headers. Please select the correct import type.",
              severity: "error",
              suggestion: detectedType.confidence > 30
                ? `This appears to be a ${detectedType.type} file.`
                : "Please ensure you are using the correct template.",
            });
          }

          const missingHeaders = expectedHeaders.filter(
            (expected) =>
              !headers.some(
                (header) =>
                  header.toLowerCase().trim() === expected.toLowerCase().trim(),
              ),
          );

          missingHeaders.forEach((header) => {
            if (requiredFields.includes(header)) {
              errors.push({
                type: "header",
                message: `Required column "${header}" is missing`,
                severity: "error",
                suggestion: `Add the "${header}" column to your file`,
              });
            } else {
              warnings.push({
                type: "optional_field",
                message: `Optional column "${header}" is missing`,
              });
            }
          });

          let validRows = 0;
          let invalidRows = 0;

          nonEmptyDataRows.forEach((row) => {
            const originalRowIndex = allDataRows.findIndex((r) => r === row);
            const rowNumber = originalRowIndex + 2;
            const rowErrorsList: RowValidationError["errors"] = [];

            requiredFields.forEach((requiredField) => {
              const headerIndex = headers.findIndex(
                (h) =>
                  h.toLowerCase().trim() === requiredField.toLowerCase().trim(),
              );

              if (headerIndex !== -1) {
                const cellValue = row[headerIndex];
                const trimmedValue = cellValue?.trim() || "";

                if (!trimmedValue) {
                  rowErrorsList.push({
                    column: requiredField,
                    reason: "Required field is empty",
                    severity: "error",
                    value: trimmedValue || `[Empty ${requiredField}]`,
                  });
                }
              } else {
                rowErrorsList.push({
                  column: requiredField,
                  reason: "Required column not found in file",
                  severity: "error",
                  value: `[Missing Column: ${requiredField}]`,
                });
              }
            });

            headers.forEach((header, headerIndex) => {
              const cellValue = row[headerIndex]?.trim() || "";
              if (!cellValue) return;

              const headerLower = header.toLowerCase();

              if (headerLower.includes("email")) {
                if (!validateEmail(cellValue)) {
                  rowErrorsList.push({
                    column: header,
                    reason: "Invalid email format",
                    severity: "warning",
                    value: cellValue,
                  });
                }
              }

              if (headerLower.includes("phone")) {
                if (!validatePhone(cellValue)) {
                  rowErrorsList.push({
                    column: header,
                    reason: "Invalid phone format. Use Malaysian format (+60123456789)",
                    severity: "warning",
                    value: cellValue,
                  });
                }
              }

              if (headerLower.includes("id number") || headerLower.includes("number")) {
                const idTypeIndex = headers.findIndex(
                  (h) =>
                    h.toLowerCase().includes("id type") ||
                    h.toLowerCase().includes("type"),
                );
                const idType = idTypeIndex !== -1 ? row[idTypeIndex]?.trim() : "";

                if (idType && !validateIdNumber(idType, cellValue)) {
                  rowErrorsList.push({
                    column: header,
                    reason: `Invalid ${idType} format`,
                    severity: "warning",
                    value: cellValue,
                  });
                }
              }

              if (headerLower.includes("date")) {
                const dateRegex = /^\d{4}-\d{2}-\d{2}$|^\d{2}\/\d{2}\/\d{4}$|^\d{2}-\d{2}-\d{4}$/;
                if (!dateRegex.test(cellValue)) {
                  rowErrorsList.push({
                    column: header,
                    reason: "Invalid date format. Use YYYY-MM-DD, DD/MM/YYYY, or DD-MM-YYYY",
                    severity: "warning",
                    value: cellValue,
                  });
                }
              }

              if (headerLower.includes("status")) {
                const validStatuses = ["active", "inactive", "pending", "suspended"];
                if (!validStatuses.includes(cellValue.toLowerCase())) {
                  rowErrorsList.push({
                    column: header,
                    reason: "Invalid status. Use: Active, Inactive, Pending, or Suspended",
                    severity: "warning",
                    value: cellValue,
                  });
                }
              }
            });

            if (rowErrorsList.length > 0) {
              rowErrors.push({
                rowNumber,
                errors: rowErrorsList,
              });

              if (rowErrorsList.some((err) => err.severity === "error")) {
                invalidRows++;
              } else {
                validRows++;
              }
            } else {
              validRows++;
            }
          });

          const systemErrors = convertToSystemErrors(rowErrors, errors);
          const isValid = errors.length === 0 && invalidRows === 0;

          resolve({
            isValid,
            errors,
            warnings,
            summary: {
              totalRows: nonEmptyDataRows.length,
              validRows,
              invalidRows,
              headers,
              expectedHeaders,
              detectedImportType: detectedType.type,
              headerMatchPercentage: Math.round(headerMatchPercentage),
              isEmpty,
              rawDataRows: allDataRows.length,
            },
            rowErrors,
            systemErrors,
          });
        };

        reader.readAsText(file);
      });
    },
    [
      parseCSV,
      isRowEmpty,
      getExpectedHeaders,
      getRequiredFields,
      detectImportType,
      validateEmail,
      validatePhone,
      validateIdNumber,
      convertToSystemErrors,
      importType,
    ],
  );

  // File drop handlers
  const handleDrag = React.useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  }, []);

  const handleDrop = React.useCallback(
    async (e: React.DragEvent) => {
      e.preventDefault();
      e.stopPropagation();
      setDragActive(false);

      if (e.dataTransfer.files && e.dataTransfer.files[0]) {
        const file = e.dataTransfer.files[0];
        await handleFileSelection(file);
      }
    },
    [],
  );

  const handleFileSelection = React.useCallback(
    async (file: File) => {
      // Check file type
      const allowedTypes = ['.csv', 'text/csv', 'application/vnd.ms-excel'];
      const fileExtension = '.' + file.name.split('.').pop()?.toLowerCase();
      const isValidType = allowedTypes.includes(file.type) || allowedTypes.includes(fileExtension);

      if (!isValidType) {
        // For invalid file types, we can show immediate feedback
        setValidationResult({
          isValid: false,
          errors: [
            {
              type: "format",
              message: "Invalid file type. Please upload a CSV file.",
              severity: "error",
              suggestion: "Only CSV files are supported for bulk import.",
            },
          ],
          warnings: [],
          summary: {
            totalRows: 0,
            validRows: 0,
            invalidRows: 0,
            headers: [],
            expectedHeaders: getExpectedHeaders(importType),
            headerMatchPercentage: 0,
            isEmpty: true,
            rawDataRows: 0,
          },
          rowErrors: [],
          systemErrors: [],
        });
        setValidationStep("completed");
        return;
      }

      // Just set the file data without validating
      setFormData({
        file,
        fileName: file.name,
        fileSize: file.size,
        importType: importType,
      });

      // Reset validation states
      setValidationResult(null);
      setValidationStep("none");
    },
    [importType, getExpectedHeaders],
  );

  const handleFileInput = React.useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files && e.target.files[0]) {
        handleFileSelection(e.target.files[0]);
      }
    },
    [handleFileSelection],
  );

  // Download template handler - simplified without states
  const handleDownloadTemplate = React.useCallback(() => {
    const headers = getExpectedHeaders(importType);
    const csvContent = headers.join(",");
    const blob = new Blob([csvContent], { type: "text/csv" });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${importType.toLowerCase()}_template.csv`;
    a.click();
    window.URL.revokeObjectURL(url);
  }, [importType, getExpectedHeaders]);

  // Step navigation handlers
  const handleNext = async () => {
    if (currentStep === 1 && formData.file) {
      // Start validation when moving from step 1 to step 2
      setIsValidating(true);
      setValidationStep("validating");

      try {
        const result = await validateFileContent(formData.file);
        setValidationResult(result);
        setValidationStep("completed");
      } catch (error) {
        console.error("Validation error:", error);
        setValidationResult({
          isValid: false,
          errors: [
            {
              type: "format",
              message: "Failed to validate file. Please ensure it's a valid CSV file.",
              severity: "error",
            },
          ],
          warnings: [],
          summary: {
            totalRows: 0,
            validRows: 0,
            invalidRows: 0,
            headers: [],
            expectedHeaders: getExpectedHeaders(importType),
            headerMatchPercentage: 0,
            isEmpty: true,
            rawDataRows: 0,
          },
          rowErrors: [],
          systemErrors: [],
        });
        setValidationStep("completed");
      } finally {
        setIsValidating(false);
      }
    }

    if (currentStep < sidebarSections.length) {
      if (!completedSteps.includes(currentStep)) {
        setCompletedSteps([...completedSteps, currentStep]);
      }
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const canProceed = () => {
    if (currentStep === 1) {
      // Only check if file is uploaded, not if validation is completed
      return formData.file !== null;
    }
    if (currentStep === 2) {
      return validationResult?.isValid || false;
    }
    return false;
  };

  // Handle submit (final step)
  const handleSubmit = () => {
    if (!formData.file || !validationResult?.isValid) return;

    setButtonState("creating");
    setUploadProgress(0);

    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setButtonState("created");

          countdownIntervalRef.current = setInterval(() => {
            setCountdown((prev) => {
              if (prev <= 1) {
                clearInterval(countdownIntervalRef.current!);
                onImport(formData);
                onClose();
                reset();
                return 3;
              }
              return prev - 1;
            });
          }, 1000);

          return 100;
        }
        return prev + 10;
      });
    }, 200);
  };

  // Reset function
  const reset = React.useCallback(() => {
    setFormData({
      file: null,
      fileName: "",
      fileSize: 0,
      importType: importType,
    });
    setValidationResult(null);
    setValidationStep("none");
    setIsValidating(false);
    setButtonState("idle");
    setUploadProgress(0);
    setCountdown(3);
    setShowAllIssues(false);
    setCurrentStep(1);
    setCompletedSteps([]);

    // Clear any running intervals
    if (countdownIntervalRef.current) {
      clearInterval(countdownIntervalRef.current);
      countdownIntervalRef.current = null;
    }
  }, [importType]);

  // Clear intervals on component unmount
  useEffect(() => {
    return () => {
      if (countdownIntervalRef.current) {
        clearInterval(countdownIntervalRef.current);
      }
    };
  }, []);

  // Reset when drawer closes or import type changes
  useEffect(() => {
    if (!isOpen) {
      reset();
    }
  }, [isOpen, reset]);

  useEffect(() => {
    setFormData((prev) => ({
      ...prev,
      importType: importType,
    }));
  }, [importType]);

  // Helper functions for UI
  const formatFileSize = (bytes: number): string => {
    if (bytes === 0) return "0 Bytes";
    const k = 1024;
    const sizes = ["Bytes", "KB", "MB", "GB"];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + " " + sizes[i];
  };

  // Validation functions for sidebar navigation
  const isStep1Complete = () => {
    return formData.file !== null;
  };


  const canAccessStep = (step: number) => {
    if (step === 1) return true; // Step 1 is always accessible
    if (step === 2) return isStep1Complete(); // Step 2 requires step 1 completion (file uploaded)
    return false;
  };

  // Step content rendering
  const renderStepContent = () => {
    switch (currentStep) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-black text-[16px]">Step 1: Import File</h3>
              <p className="text-sm text-gray-600 mt-1">
                Download the template, fill in your data, and upload the completed file.
              </p>
            </div>

            {/* Download Template Section */}
            <div className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-900/30 p-4 rounded-xl border border-blue-200/50 dark:border-blue-800/50">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900 dark:text-gray-100 mb-1">
                    Download {importType} Template
                  </h4>
                  <p className="text-sm text-gray-600 dark:text-gray-300">
                    Get the CSV template with the correct column headers for importing {importType.toLowerCase()} data.
                  </p>
                </div>
                <Button
                  onClick={handleDownloadTemplate}
                  variant="outline"
                  className="ml-4 bg-white hover:bg-gray-50 border-blue-200 text-blue-700 hover:text-blue-800"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download Template
                </Button>
              </div>
            </div>

            {/* File Upload Section */}
            <div className="space-y-4">
              <h4 className="font-medium text-gray-900 dark:text-gray-100">
                Upload Your File
              </h4>

              <div
                className={`
                  relative border-2 border-dashed rounded-xl p-8 text-center transition-all duration-200
                  ${
                    dragActive
                      ? "border-blue-400 bg-blue-50 dark:bg-blue-900/20"
                      : "border-gray-300 dark:border-gray-600 hover:border-gray-400 dark:hover:border-gray-500"
                  }
                `}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
              >
                <input
                  type="file"
                  accept=".csv"
                  onChange={handleFileInput}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                />

                <div className="space-y-3">
                  <div className="mx-auto w-12 h-12 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
                    <Upload className="w-6 h-6 text-gray-600 dark:text-gray-300" />
                  </div>

                  <div>
                    <p className="font-medium text-gray-900 dark:text-gray-100">
                      Drop your CSV file here
                    </p>
                    <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
                      or click to browse and select a file
                    </p>
                  </div>

                  <div className="text-xs text-gray-500 dark:text-gray-400">
                    Supported format: CSV files only
                  </div>
                </div>
              </div>

              {/* File Info Display */}
              {formData.file && (
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-lg p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
                        <FileText className="w-5 h-5 text-blue-600 dark:text-blue-400" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-gray-900 dark:text-gray-100 truncate">
                          {formData.fileName}
                        </p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                          {formatFileSize(formData.fileSize)}
                        </p>
                      </div>
                    </div>

                    {/* File Status */}
                    <div className="ml-3 flex-shrink-0">
                      <div className="flex items-center space-x-2">
                        <CheckCircle className="w-4 h-4 text-green-600" />
                        <span className="text-xs text-green-600">Ready for validation</span>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <h3 className="font-medium text-black text-[16px]">Step 2: File Validation</h3>
              <p className="text-sm text-gray-600 mt-1">
                Review validation results and fix any issues before importing.
              </p>
            </div>

            {/* Show validation in progress */}
            {isValidating && (
              <div className="flex items-center justify-center py-12">
                <div className="text-center">
                  <Loader2 className="w-8 h-8 animate-spin text-blue-600 mx-auto mb-4" />
                  <p className="text-gray-700 font-medium">Validating your file...</p>
                  <p className="text-sm text-gray-500 mt-1">Please wait while we check your data</p>
                </div>
              </div>
            )}

            {validationResult && !isValidating && (
              <div className="space-y-4">
                {/* Summary */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-green-700">
                      {validationResult.summary.validRows}
                    </div>
                    <div className="text-sm text-green-600">Valid Rows</div>
                  </div>
                  <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-red-700">
                      {validationResult.summary.invalidRows}
                    </div>
                    <div className="text-sm text-red-600">Invalid Rows</div>
                  </div>
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-blue-700">
                      {validationResult.summary.totalRows}
                    </div>
                    <div className="text-sm text-blue-600">Total Rows</div>
                  </div>
                </div>

                {/* Status */}
                {validationResult.isValid ? (
                  <Alert className="border-green-200 bg-green-50">
                    <CheckCircle className="w-4 h-4 text-green-600" />
                    <AlertDescription className="text-green-800">
                      File validation successful! Your file is ready to import.
                    </AlertDescription>
                  </Alert>
                ) : (
                  <Alert className="border-red-200 bg-red-50">
                    <AlertTriangle className="w-4 h-4 text-red-600" />
                    <AlertDescription className="text-red-800">
                      File validation failed. Please fix the issues below before importing.
                    </AlertDescription>
                  </Alert>
                )}

                {/* System Errors Table */}
                {validationResult.systemErrors.length > 0 && (
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h4 className="font-medium text-red-900">Data Issues:</h4>
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => setShowAllIssues(!showAllIssues)}
                        className="text-xs"
                      >
                        {showAllIssues ? 'Show Less' : `Show All (${validationResult.systemErrors.length})`}
                      </Button>
                    </div>
                    <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="bg-gray-50 border-b border-gray-200">
                            <tr>
                              <th className="text-left py-2 px-3 font-medium text-gray-600">Row</th>
                              <th className="text-left py-2 px-3 font-medium text-gray-600">Field</th>
                              <th className="text-left py-2 px-3 font-medium text-gray-600">Issue</th>
                              <th className="text-left py-2 px-3 font-medium text-gray-600">Type</th>
                            </tr>
                          </thead>
                          <tbody>
                            {(showAllIssues ? validationResult.systemErrors : validationResult.systemErrors.slice(0, 5))
                              .map((error, index) => (
                              <tr key={index} className="border-b border-gray-100">
                                <td className="py-2 px-3">{error.rowNo}</td>
                                <td className="py-2 px-3 font-medium">{error.fieldValue}</td>
                                <td className="py-2 px-3">{error.reason}</td>
                                <td className="py-2 px-3">
                                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                                    error.severity === 'error'
                                      ? 'bg-red-100 text-red-800'
                                      : 'bg-yellow-100 text-yellow-800'
                                  }`}>
                                    {error.severity === 'error' ? 'Error' : 'Warning'}
                                  </span>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  if (!isOpen) return null;

  return (
    <TooltipProvider>
      {/* Overlay */}
      {showOverlay && (
        <div
          className="fixed top-0 left-0 right-0 bottom-0 w-full h-full bg-black/55 z-[9998] transition-all duration-300 ease-out"
          onClick={onClose}
        />
      )}

      {/* Import Drawer */}
      <div
        className={`fixed top-5 bottom-5 right-5 flex flex-col w-[55%] max-w-[55%] rounded-xl border border-gray-200/50 bg-gradient-card shadow-2xl z-[9999] transition-all duration-300 ease-out transform ${
          isOpen
            ? "translate-x-0 opacity-100"
            : "translate-x-full opacity-0"
        }`}
        style={{
          width: size,
          maxWidth: size,
          boxShadow:
            "0 25px 50px -12px rgba(0, 0, 0, 0.25), 0 0 0 1px rgba(255, 255, 255, 0.05)",
          animation: isOpen
            ? "slideInRight 0.3s ease-out"
            : "slideOutRight 0.3s ease-out",
        }}
      >
        {/* Drawer Header - Full Width */}
        <div className="px-6 py-5 border-b border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-t-xl shrink-0">
          <div className="flex items-start justify-between">
            <div className="flex items-start">
              <div className="w-8 h-8 rounded-lg bg-[#2B7FFF] flex items-center justify-center mr-3">
                <Upload className="w-4 h-4 text-white" />
              </div>
              <div className="text-left flex-1">
                <h3 className="text-lg font-semibold text-[#2B7FFF] mb-1">
                  {title}
                </h3>
                <p className="text-sm text-muted-foreground">
                  {description}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="flex items-center justify-center w-8 h-8 rounded-md text-gray-500 hover:text-gray-700 hover:bg-white/80 hover:backdrop-blur-sm hover:shadow-md transition-all duration-200 ml-4"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Main Content Area - Sidebar and Content Side by Side */}
        <div className="flex flex-1 min-h-0">
          {/* Sidebar */}
          <div className={`${sidebarCollapsed ? 'w-16' : 'w-64'} transition-all duration-300 border-r border-gray-200/50 bg-gray-50/80 backdrop-blur-md flex flex-col`}>
            {/* Sidebar Content */}
            <div className="flex-1 overflow-y-auto sidebar-scroll">
              <div className="p-3 transition-all duration-300">
                {/* Navigation */}
                <nav className="space-y-1 px-0">
                  {sidebarSections.map((section) => {
                    const isActive = currentStep === section.step;
                    const isCompleted = currentStep > section.step;
                    const canAccess = canAccessStep(section.step);
                    const isLocked = !canAccess;

                    const buttonContent = (
                      <Button
                        key={section.id}
                        variant="ghost"
                        onClick={() => {
                          if (canAccess) {
                            setCurrentStep(section.step);
                          }
                        }}
                        disabled={isLocked}
                        className={sidebarCollapsed
                          ? `w-full h-11 p-1 mx-0 rounded-lg transition-all duration-200 ${
                              isLocked
                                ? "cursor-not-allowed opacity-50"
                                : isActive
                                ? "bg-blue-50 hover:bg-blue-100"
                                : "hover:bg-gray-100 dark:hover:bg-gray-800"
                            }`
                          : `w-full justify-start h-11 rounded-lg transition-all duration-200 ${
                              isLocked
                                ? "cursor-not-allowed opacity-50 text-gray-400"
                                : isActive
                                ? "bg-primary/10 text-primary"
                                : "text-gray-700 hover:text-gray-900 hover:bg-gray-50"
                            }`
                        }
                      >
                        {sidebarCollapsed ? (
                          <div
                            className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold transition-all duration-200 ${
                              isLocked
                                ? "bg-gray-300 text-gray-500"
                                : isCompleted
                                ? "bg-green-500 text-white"
                                : isActive
                                ? "bg-primary text-primary-foreground"
                                : "bg-gray-200 text-gray-700 hover:bg-primary hover:text-primary-foreground"
                            }`}
                          >
                            {isLocked ? (
                              <Lock className="w-3 h-3" />
                            ) : isCompleted ? (
                              <Check className="w-3 h-3" />
                            ) : (
                              section.step
                            )}
                          </div>
                        ) : (
                          <>
                            <div
                              className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold mr-3 transition-all duration-200 ${
                                isLocked
                                  ? "bg-gray-300 text-gray-500"
                                  : isCompleted
                                  ? "bg-green-500 text-white"
                                  : isActive
                                  ? "bg-primary text-primary-foreground"
                                  : "bg-gray-200 text-gray-700"
                              }`}
                            >
                              {isLocked ? (
                                <Lock className="w-3 h-3" />
                              ) : isCompleted ? (
                                <Check className="w-3 h-3" />
                              ) : (
                                section.step
                              )}
                            </div>
                            <span className={`truncate font-medium ${isLocked ? 'text-gray-400' : ''}`}>
                              {section.label}
                            </span>
                          </>
                        )}
                      </Button>
                    );

                    if (sidebarCollapsed) {
                      return (
                        <Tooltip key={section.id} delayDuration={300}>
                          <TooltipTrigger asChild>
                            {buttonContent}
                          </TooltipTrigger>
                          <TooltipContent
                            side="right"
                            align="center"
                            className="bg-gray-900 text-white px-3 py-2 rounded-md text-sm font-medium shadow-lg border border-gray-700 z-[60]"
                            sideOffset={8}
                          >
                            <div className="flex items-center space-x-2">
                              {isLocked && <Lock className="w-3 h-3" />}
                              <span>{section.label}</span>
                            </div>
                            {isLocked && (
                              <div className="text-xs text-gray-300 mt-1">
                                Complete previous steps to unlock
                              </div>
                            )}
                          </TooltipContent>
                        </Tooltip>
                      );
                    }

                    return buttonContent;
                  })}
                </nav>
              </div>
            </div>

            {/* Sidebar Bottom - Toggle Button */}
            <div className="p-4 border-t border-gray-200/50 shrink-0 transition-all duration-300">
              {sidebarCollapsed ? (
                <button
                  onClick={toggleSidebar}
                  className="w-full h-8 flex items-center justify-center rounded-lg text-gray-700 hover:text-gray-900 hover:bg-gray-100 transition-all duration-200"
                  title="Expand sidebar"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <Button
                  variant="ghost"
                  onClick={toggleSidebar}
                  className="w-full justify-start h-8 rounded-lg text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200"
                >
                  <ChevronLeft className="w-4 h-4 mr-3" />
                  <span>Collapse</span>
                </Button>
              )}
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 flex flex-col">
            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6 sidebar-scroll bg-white">
              {renderStepContent()}
            </div>
          </div>
        </div>

        {/* Footer with Action Buttons - Full Width Under Both Sidebar and Content */}
        <div className="px-6 py-4 border-t border-gray-200/50 bg-[#2B7FFF]/5 backdrop-blur-md rounded-b-xl shrink-0">
          <div className="flex justify-between items-center">
            {/* Left side - Navigation */}
            <div className="flex space-x-3">
              {currentStep > 1 && (
                <Button
                  variant="outline"
                  onClick={handleBack}
                  className="px-6 py-2 border-gray-300 text-slate-600 hover:bg-slate-50 bg-white transition-all duration-200 rounded-lg flex items-center"
                >
                  <ChevronLeft className="w-4 h-4 mr-2" />
                  Previous
                </Button>
              )}
            </div>

            {/* Right side - Actions */}
            <div className="flex space-x-3">
              <Button
                variant="outline"
                onClick={onClose}
                className="px-6 py-2 border-gray-300 text-slate-600 hover:bg-slate-50 bg-white transition-all duration-200 rounded-lg"
              >
                Cancel
              </Button>
              {currentStep < 2 ? (
                <Button
                  onClick={handleNext}
                  disabled={!canProceed() || isValidating}
                  className="px-6 py-2 bg-[#2B7FFF] text-white hover:bg-[#2B7FFF]/90 transition-all duration-200 rounded-lg"
                >
                  {isValidating ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Validating...
                    </>
                  ) : (
                    <>
                      Next
                      <ChevronRight className="w-4 h-4 ml-2" />
                    </>
                  )}
                </Button>
              ) : (
                <Button
                  onClick={handleSubmit}
                  disabled={buttonState !== 'idle' || !canProceed()}
                  className={`px-6 py-2 text-white transition-all duration-200 rounded-lg ${
                    buttonState === 'idle'
                      ? 'bg-[#2B7FFF] hover:bg-[#2B7FFF]/90'
                      : buttonState === 'creating'
                      ? 'bg-[#2B7FFF]/80 cursor-not-allowed'
                      : 'bg-[#2B7FFF] hover:bg-[#2B7FFF]'
                  }`}
                >
                  {buttonState === 'idle' && (
                    <>
                      Import Data
                    </>
                  )}
                  {buttonState === 'creating' && (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Importing...
                    </>
                  )}
                  {buttonState === 'created' && (
                    <>
                      <Check className="w-4 h-4 mr-2" />
                      Imported!
                    </>
                  )}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </TooltipProvider>
  );
}