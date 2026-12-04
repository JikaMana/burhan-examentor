import { useEffect, useRef } from "react";
import { SCHEDULE, SCHEDULE_NOTE } from "../data/schedule";
import { CloseIcon } from "./Icons";

interface Props {
  open: boolean;
  onClose: () => void;
}

/**
 * Class schedule popup (a bottom sheet on phones). Uses the native <dialog>,
 * which gives the Esc key, focus handling and a click-outside target.
 */
export default function ScheduleModal({ open, onClose }: Props) {
  const ref = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={ref}
      className="schedule"
      aria-labelledby="schedule-title"
      onClose={onClose}
      onClick={(e) => {
        // A click on the dialog element itself is a click on the backdrop.
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="schedule__bar">
        <h2 id="schedule-title">Class schedule</h2>
        <button
          type="button"
          className="schedule__close"
          onClick={onClose}
          aria-label="Close class schedule"
        >
          <CloseIcon />
        </button>
      </div>

      <div className="schedule__body">
        <table className="sched">
          <thead>
            <tr>
              <th scope="col">Subject</th>
              <th scope="col">Class 1</th>
              <th scope="col">Class 2</th>
            </tr>
          </thead>
          <tbody>
            {SCHEDULE.map((row) => (
              <tr key={row.subject}>
                <th scope="row">{row.subject}</th>
                <td data-label="Class 1">{row.class1}</td>
                <td data-label="Class 2">{row.class2}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="schedule__note">{SCHEDULE_NOTE}</p>
      </div>
    </dialog>
  );
}
