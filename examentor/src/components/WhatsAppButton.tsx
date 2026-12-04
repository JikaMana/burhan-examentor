import type { ReactNode } from "react";
import { GENERAL_MESSAGE } from "../config";
import { track } from "../lib/analytics";
import { whatsappUrl } from "../lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

interface Props {
  /** Which button this is. Sent to analytics on every click. */
  button:
    | "top_bar"
    | "hero"
    | "final_banner"
    | "floating"
    | "full_jamb_package"
    | "custom_plan";
  message?: string;
  children?: ReactNode;
  className?: string;
  disabled?: boolean;
  ariaLabel?: string;
}

/** Every WhatsApp call to action on the page goes through this component. */
export default function WhatsAppButton({
  button,
  message = GENERAL_MESSAGE,
  children,
  className = "",
  disabled = false,
  ariaLabel,
}: Props) {
  const classes = `btn btn--wa ${className}`.trim();

  if (disabled) {
    return (
      <button type="button" className={classes} disabled>
        <WhatsAppIcon className="btn__icon" />
        {children}
      </button>
    );
  }

  return (
    <a
      className={classes}
      href={whatsappUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      onClick={() => track("whatsapp_click", { button })}
    >
      <WhatsAppIcon className="btn__icon" />
      {children}
    </a>
  );
}
