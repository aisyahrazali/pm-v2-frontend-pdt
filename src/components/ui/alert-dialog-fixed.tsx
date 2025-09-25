"use client";

import * as AlertDialogPrimitive from "@radix-ui/react-alert-dialog";
import * as React from "react";

import { buttonVariants } from "./button-variants";
import { cn } from "./utils";

// Since AlertDialogPrimitive.Root doesn't accept ref, we don't use forwardRef here
const AlertDialogComponent = (
    props: React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Root>
) => <AlertDialogPrimitive.Root {...props} />;
AlertDialogComponent.displayName = "AlertDialog";

const AlertDialogTriggerComponent = React.forwardRef<
    React.ElementRef<typeof AlertDialogPrimitive.Trigger>,
    React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Trigger>
>(({ ...props }, ref) => <AlertDialogPrimitive.Trigger ref={ref} {...props} />);
AlertDialogTriggerComponent.displayName = "AlertDialogTrigger";

const AlertDialogPortalComponent = ({ ...props }: AlertDialogPrimitive.AlertDialogPortalProps) => (
    <AlertDialogPrimitive.Portal {...props} />
);
AlertDialogPortalComponent.displayName = "AlertDialogPortal";

const AlertDialogOverlayComponent = React.forwardRef<
    React.ElementRef<typeof AlertDialogPrimitive.Overlay>,
    React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
    <AlertDialogPrimitive.Overlay
        ref={ref}
        className={cn(
            "data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 fixed inset-0 z-50 bg-black/50",
            className,
        )}
        {...props}
    />
));
AlertDialogOverlayComponent.displayName = "AlertDialogOverlay";

const AlertDialogContentComponent = React.forwardRef<
    React.ElementRef<typeof AlertDialogPrimitive.Content>,
    React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>
>(({ className, ...props }, ref) => (
    <AlertDialogPortalComponent>
        <AlertDialogOverlayComponent />
        <AlertDialogPrimitive.Content
            ref={ref}
            className={cn(
                "bg-background data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border p-6 shadow-lg duration-200 sm:max-w-lg",
                className,
            )}
            {...props}
        />
    </AlertDialogPortalComponent>
));
AlertDialogContentComponent.displayName = "AlertDialogContent";

const AlertDialogHeaderComponent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn("flex flex-col gap-2 text-center sm:text-left", className)}
        {...props}
    />
));
AlertDialogHeaderComponent.displayName = "AlertDialogHeader";

const AlertDialogFooterComponent = React.forwardRef<
    HTMLDivElement,
    React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => (
    <div
        ref={ref}
        className={cn(
            "flex flex-col-reverse gap-2 sm:flex-row sm:justify-end",
            className,
        )}
        {...props}
    />
));
AlertDialogFooterComponent.displayName = "AlertDialogFooter";

const AlertDialogTitleComponent = React.forwardRef<
    React.ElementRef<typeof AlertDialogPrimitive.Title>,
    React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(({ className, ...props }, ref) => (
    <AlertDialogPrimitive.Title
        ref={ref}
        className={cn("text-lg font-semibold", className)}
        {...props}
    />
));
AlertDialogTitleComponent.displayName = "AlertDialogTitle";

const AlertDialogDescriptionComponent = React.forwardRef<
    React.ElementRef<typeof AlertDialogPrimitive.Description>,
    React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(({ className, ...props }, ref) => (
    <AlertDialogPrimitive.Description
        ref={ref}
        className={cn("text-muted-foreground text-sm", className)}
        {...props}
    />
));
AlertDialogDescriptionComponent.displayName = "AlertDialogDescription";

const AlertDialogActionComponent = React.forwardRef<
    React.ElementRef<typeof AlertDialogPrimitive.Action>,
    React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Action>
>(({ className, ...props }, ref) => (
    <AlertDialogPrimitive.Action
        ref={ref}
        className={cn(buttonVariants(), className)}
        {...props}
    />
));
AlertDialogActionComponent.displayName = "AlertDialogAction";

const AlertDialogCancelComponent = React.forwardRef<
    React.ElementRef<typeof AlertDialogPrimitive.Cancel>,
    React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Cancel>
>(({ className, ...props }, ref) => (
    <AlertDialogPrimitive.Cancel
        ref={ref}
        className={cn(buttonVariants({ variant: "outline" }), className)}
        {...props}
    />
));
AlertDialogCancelComponent.displayName = "AlertDialogCancel";

// Re-export with explicit names
export const AlertDialog = AlertDialogComponent;
export const AlertDialogTrigger = AlertDialogTriggerComponent;
export const AlertDialogPortal = AlertDialogPortalComponent;
export const AlertDialogOverlay = AlertDialogOverlayComponent;
export const AlertDialogContent = AlertDialogContentComponent;
export const AlertDialogHeader = AlertDialogHeaderComponent;
export const AlertDialogFooter = AlertDialogFooterComponent;
export const AlertDialogTitle = AlertDialogTitleComponent;
export const AlertDialogDescription = AlertDialogDescriptionComponent;
export const AlertDialogAction = AlertDialogActionComponent;
export const AlertDialogCancel = AlertDialogCancelComponent;
