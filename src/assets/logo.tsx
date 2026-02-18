import * as React from "react";
import { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 44 44"
      className="fill-accent"
      width={props.width || 44}
      height={props.height || 44}
      {...props}
    >
      <path d="M8.323 9.479A9.113 9.113 0 0 1 17.436.366h17.285a9.113 9.113 0 1 1 0 18.226H17.437A9.113 9.113 0 0 1 8.322 9.48ZM16.484 38.118a5.516 5.516 0 1 1 11.032 0 5.516 5.516 0 0 1-11.032 0Z" />
      <path d="M.166 25.603a7.011 7.011 0 0 1 7.011-7.012h17.408a7.011 7.011 0 1 1 0 14.023H7.177a7.011 7.011 0 0 1-7.011-7.011Z" />
    </svg>
  );
}
