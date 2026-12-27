import * as DialogPrimitive from "@radix-ui/react-dialog";
import "./sheet.css";

export const Sheet = DialogPrimitive.Root;
export const SheetTrigger = DialogPrimitive.Trigger;
export const SheetClose = DialogPrimitive.Close;
export const SheetTitle = DialogPrimitive.Title;

export const SheetContent = ({
  children,
  className = "",
  container,
  side = "right",
  ...props
}) => (
  <DialogPrimitive.Portal container={container}>
    <DialogPrimitive.Overlay className="ui-sheet-overlay" />
    <DialogPrimitive.Content
      className={`ui-sheet-content ui-sheet-content-${side} ${className}`.trim()}
      {...props}
    >
      {children}
    </DialogPrimitive.Content>
  </DialogPrimitive.Portal>
);
