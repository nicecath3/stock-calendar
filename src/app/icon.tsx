import { ImageResponse } from "next/og";
import { IconArt } from "./icon-art";

// 브라우저 탭 아이콘 (빌드할 때 한 번 만들어요)
export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default function Icon() {
  return new ImageResponse(<IconArt size={size.width} />, size);
}
