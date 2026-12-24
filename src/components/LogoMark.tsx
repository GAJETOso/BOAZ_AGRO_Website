import { logo } from "../data/images";

export default function LogoMark() {
  // A small SVG: next/image would add nothing.
  // eslint-disable-next-line @next/next/no-img-element
  return <img className="logo-mark" src={logo} alt="" width={44} height={44} />;
}
