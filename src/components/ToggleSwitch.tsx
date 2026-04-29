interface ToggleSwitchProps {
  checked: boolean;
  label: string;
  onChange: () => void;
}

export function ToggleSwitch({ checked, label, onChange }: ToggleSwitchProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={onChange}
      className="relative h-7 w-12 rounded-full border transition duration-200"
      style={{
        borderColor: checked ? 'color-mix(in oklch, var(--accent) 54%, var(--line))' : 'var(--line)',
        background: checked ? 'color-mix(in oklch, var(--accent) 34%, var(--panel-muted))' : 'var(--panel-muted)',
      }}
    >
      <span
        className={`absolute top-1 h-5 w-5 rounded-full shadow transition duration-200 ${
          checked ? 'left-6' : 'left-1'
        }`}
        style={{ background: checked ? 'var(--accent)' : 'var(--fg-subtle)' }}
      />
    </button>
  );
}
