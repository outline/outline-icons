import React from "react";
import Icon from "./Icon";
import { Props } from "./Icon";

function FolderIcon(
  props: Props,
  ref: React.ForwardedRef<SVGSVGElement>
): React.ReactElement<React.ComponentProps<any>, any> {
  return (
    <Icon ref={ref} {...props}>
      <path d="M6 5H9.58579C9.851 5 10.1054 5.10536 10.2929 5.29289L12 7H18C19.1046 7 20 7.89543 20 9V17C20 18.1046 19.1046 19 18 19H6C4.89543 19 4 18.1046 4 17V7C4 5.89543 4.89543 5 6 5Z" />
    </Icon>
  );
}

export default React.forwardRef(FolderIcon);
