import { Button } from "@/components/ui/button";

interface SlotListProps {
  slots: string[];
  onSelect: (slot: string) => void;
  isDisabled?: (slot: string) => boolean;
}

export const SlotList = ({ slots, onSelect, isDisabled }: SlotListProps) => (
  <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
    {slots.map((slot) => {
      const disabled = isDisabled?.(slot) ?? false;
      return (
        <Button
          key={slot}
          variant="outline"
          size="sm"
          className="h-11 disabled:cursor-not-allowed disabled:opacity-50"
          onClick={() => {
            if (disabled) return;
            onSelect(slot);
          }}
          disabled={disabled}
        >
          {slot}
        </Button>
      );
    })}
  </div>
);
