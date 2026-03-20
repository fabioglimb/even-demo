import { useState, useEffect, useCallback } from 'react';
import {
  ScreenHeader, SectionHeader, Divider,
  TimerRing, Dialog, Toast, EmptyState, Loading, Button,
  BottomSheet, CTAGroup, ConfirmDialog,
  DatePicker, TimePicker, SelectionPicker,
} from 'even-toolkit/web';

export function FeedbackScreen() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const [confirmOpen, setConfirmOpen] = useState(false);
  const [dateOpen, setDateOpen] = useState(false);
  const [timeOpen, setTimeOpen] = useState(false);
  const [selectionOpen, setSelectionOpen] = useState(false);
  const [dateVal, setDateVal] = useState({ day: 14, month: 9, year: 2001 });
  const [timeVal, setTimeVal] = useState<{ hour: number; minute: number; period?: 'AM' | 'PM' }>({ hour: 4, minute: 50, period: 'AM' });
  const [selVal, setSelVal] = useState('3');

  const TOTAL = 120;
  const [remaining, setRemaining] = useState(TOTAL);
  const [timerRunning, setTimerRunning] = useState(false);

  useEffect(() => {
    if (!timerRunning || remaining <= 0) return;
    const id = setInterval(() => setRemaining((r) => Math.max(0, r - 1)), 1000);
    return () => clearInterval(id);
  }, [timerRunning, remaining]);

  const resetTimer = useCallback(() => { setRemaining(TOTAL); setTimerRunning(false); }, []);

  return (
    <>
      <ScreenHeader title="Feedback" subtitle="8 feedback & overlay components" />

      {/* TimerRing */}
      <SectionHeader title="TimerRing" />
      <div className="flex items-center gap-6">
        <TimerRing remaining={remaining} total={TOTAL} size={120} />
        <div className="flex flex-col gap-2">
          <Button size="sm" onClick={() => setTimerRunning((r) => !r)}>{timerRunning ? 'Pause' : 'Start'}</Button>
          <Button size="sm" variant="default" onClick={resetTimer}>Reset</Button>
          <span className="text-[13px] tracking-[-0.13px] text-text-dim">{remaining}s / {TOTAL}s</span>
        </div>
      </div>

      <Divider variant="spaced" />

      {/* ConfirmDialog (NEW) */}
      <SectionHeader title="ConfirmDialog" />
      <Button variant="danger" onClick={() => setConfirmOpen(true)}>Delete Account</Button>
      <ConfirmDialog
        open={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={() => alert('Deleted!')}
        title="Delete Account?"
        description="This will permanently remove your account and all data. This action cannot be undone."
        confirmLabel="Delete"
        cancelLabel="Cancel"
        variant="danger"
      />

      <Divider variant="spaced" />

      {/* Dialog (centered popup) */}
      <SectionHeader title="Dialog (Pop-up)" />
      <Button variant="default" onClick={() => setDialogOpen(true)}>Open Dialog</Button>
      <Dialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        title="Title"
        icon={<svg width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2}><rect x="3" y="3" width="18" height="18" rx="2" /><path d="M9 12h6M12 9v6" /></svg>}
      >
        Lorem ipsum dolor sit amet, consectetur adipiscing elit. Curabitur nec lorem ac nulla placerat tincidunt. Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium dolorem.
      </Dialog>

      <Divider variant="spaced" />

      {/* BottomSheet */}
      <SectionHeader title="BottomSheet + CTAGroup" />
      <Button variant="default" onClick={() => setSheetOpen(true)}>Open Bottom Sheet</Button>
      <BottomSheet open={sheetOpen} onClose={() => setSheetOpen(false)}>
        <div className="px-4 py-3">
          <h3 className="text-[17px] tracking-[-0.17px] text-center">Share via</h3>
        </div>
        <CTAGroup layout="side-by-side" actions={[
          { label: 'Copy Link', onClick: () => setSheetOpen(false) },
          { label: 'Share', onClick: () => setSheetOpen(false), variant: 'highlight' },
        ]} />
        <div className="mt-3">
          <CTAGroup actions={[{ label: 'Cancel', onClick: () => setSheetOpen(false) }]} />
        </div>
      </BottomSheet>

      <Divider variant="spaced" />

      {/* Toast */}
      <SectionHeader title="Toast" />
      <div className="flex flex-col gap-3">
        <Toast variant="info" message="Firmware update available." />
        <Toast variant="warning" message="Battery below 20%." />
        <Toast variant="error" message="Connection lost." />
        <Toast variant="undo" message="Item removed." action={<button className="text-[15px] underline cursor-pointer bg-transparent border-none text-text">Undo</button>} />
      </div>

      <Divider variant="spaced" />

      {/* EmptyState */}
      <SectionHeader title="EmptyState" />
      <EmptyState
        icon={<svg className="w-12 h-12 text-text-dim" fill="none" viewBox="0 0 48 48" stroke="currentColor" strokeWidth={1.5}><path strokeLinecap="round" strokeLinejoin="round" d="M12 20l12-12 12 12M12 28l12 12 12-12" /></svg>}
        title="No results found"
        description="Try adjusting your search or filters."
        action={{ label: 'Clear Filters', onClick: () => {} }}
      />

      <Divider variant="spaced" />

      {/* Loading */}
      <SectionHeader title="Loading" />
      <div className="flex items-center gap-4">
        <Loading size={24} /><Loading size={32} /><Loading size={48} />
        <span className="text-[13px] tracking-[-0.13px] text-text-dim">Pixel spinner</span>
      </div>

      <Divider variant="spaced" />

      {/* ScrollPicker variants */}
      <SectionHeader title="ScrollPicker" />
      <div className="flex flex-col gap-3">
        <Button variant="default" onClick={() => setDateOpen(true)}>Date Picker</Button>
        <Button variant="default" onClick={() => setTimeOpen(true)}>Time Picker (12h)</Button>
        <Button variant="default" onClick={() => setSelectionOpen(true)}>Selection Picker</Button>
        <span className="text-[13px] tracking-[-0.13px] text-text-dim">
          Date: {dateVal.day}/{dateVal.month}/{dateVal.year} — Time: {timeVal.hour}:{String(timeVal.minute).padStart(2, '0')} {timeVal.period} — Sel: {selVal}
        </span>
      </div>

      <DatePicker open={dateOpen} onClose={() => setDateOpen(false)} title="Select Date" value={dateVal} onValueChange={setDateVal} />
      <TimePicker open={timeOpen} onClose={() => setTimeOpen(false)} title="Select Time" value={timeVal} onValueChange={setTimeVal} format="12h" />
      <SelectionPicker
        open={selectionOpen}
        onClose={() => setSelectionOpen(false)}
        title="Choose Option"
        options={[
          { value: '1', label: 'Selection 1' },
          { value: '2', label: 'Selection 2' },
          { value: '3', label: 'Selection 3' },
          { value: '4', label: 'Selection 4' },
          { value: '5', label: 'Selection 5' },
        ]}
        value={selVal}
        onValueChange={setSelVal}
      />
    </>
  );
}
