import type { FC, MouseEventHandler } from "react";

interface PeriodButtonProps {
  label: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

const PeriodButton: FC<PeriodButtonProps> = ({ label, onClick }) => (
  <button
    type="button"
    tabIndex={0}
    className='base-Button-root text-lg inline-flex items-center justify-center select-none appearance-none m-0 relative normal-case align-middle transition-colors duration-350 ease-out shrink-0 outline-none [[data-component-type="button"]+&amp;]:ml-4 cursor-pointer border-none px-0 bg-transparent h-[1.5em] hover:text-blue-500 hover:underline active:text-blue-500 active:underline focus-visible:shadow-[0_0_0_3px_rgba(32,78,207,0.48)] focus-visible:rounded-sm'
    aria-disabled="false"
    data-component-type="button"
    onClick={onClick}
    role="button"
  >
    <span className="items-center inline-flex font-semibold text-blue-500 text-md">
      {label}
    </span>
  </button>
);

export default PeriodButton;