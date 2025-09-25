// This is a wrapper around the alert-dialog component to fix TypeScript issues
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog';
import * as React from 'react';
import {
    AlertDialog as OriginalAlertDialog,
    AlertDialogAction as OriginalAlertDialogAction,
    AlertDialogCancel as OriginalAlertDialogCancel,
    AlertDialogContent as OriginalAlertDialogContent,
    AlertDialogDescription as OriginalAlertDialogDescription,
    AlertDialogFooter as OriginalAlertDialogFooter,
    AlertDialogHeader as OriginalAlertDialogHeader,
    AlertDialogOverlay as OriginalAlertDialogOverlay,
    AlertDialogPortal as OriginalAlertDialogPortal,
    AlertDialogTitle as OriginalAlertDialogTitle,
    AlertDialogTrigger as OriginalAlertDialogTrigger
} from '../alert-dialog';

// Re-export components with explicit types
export const AlertDialog = OriginalAlertDialog;
export const AlertDialogTrigger = OriginalAlertDialogTrigger;
export const AlertDialogPortal = OriginalAlertDialogPortal;
export const AlertDialogOverlay = OriginalAlertDialogOverlay;
export const AlertDialogContent = OriginalAlertDialogContent;
export const AlertDialogHeader = OriginalAlertDialogHeader;
export const AlertDialogFooter = OriginalAlertDialogFooter;
export const AlertDialogTitle = OriginalAlertDialogTitle;
export const AlertDialogDescription = OriginalAlertDialogDescription;
export const AlertDialogAction = OriginalAlertDialogAction;
export const AlertDialogCancel = OriginalAlertDialogCancel;

// Re-export types explicitly to ensure type safety
export type AlertDialogProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Root>;
export type AlertDialogTriggerProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Trigger>;
export type AlertDialogPortalProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Portal>;
export type AlertDialogOverlayProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>;
export type AlertDialogContentProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>;
export type AlertDialogTitleProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>;
export type AlertDialogDescriptionProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>;
export type AlertDialogActionProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>;
export type AlertDialogCancelProps = React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>;
