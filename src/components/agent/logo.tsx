import { Link } from "@tanstack/react-router";
import { PupilLogo } from "@/components/site/logo";
export { PupilMark as LogoMark } from "@/components/site/logo";

export function Logo({ className }: { className?: string }) {
  return <Link to="/" aria-label="Pupil Agent home"><PupilLogo className={className} /></Link>;
}
