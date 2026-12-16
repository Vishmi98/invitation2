import Image from "next/image";

const ROSETTE_IMAGE = "/images/template_4/Rosette.png";

type Props = {
  className?: string;
};

/** The gold rose-window artwork used throughout the invitation. */
export function Rosette({ className }: Props) {
  return (
    <Image
      src={ROSETTE_IMAGE}
      alt=""
      aria-hidden="true"
      width={1280}
      height={1280}
      sizes="96px"
      className={className}
    />
  );
}
