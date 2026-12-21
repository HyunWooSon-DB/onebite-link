"use client";

import { useState } from "react";

type LinkThumbnailProps = {
  src?: string;
  title: string;
};

// 썸네일이 없거나 불러오기에 실패하면 제목 첫 글자로 대체
export default function LinkThumbnail({ src, title }: LinkThumbnailProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div className="flex aspect-[1.91/1] w-full items-center justify-center bg-[var(--hover-bg)]">
        <span className="text-4xl font-bold text-[var(--accent)]">
          {title.charAt(0).toUpperCase()}
        </span>
      </div>
    );
  }

  return (
    // 외부 사이트의 임의 이미지라 next/image의 도메인 허용 목록 대신 일반 img 사용
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt=""
      loading="lazy"
      decoding="async"
      // 일부 이미지 CDN은 다른 사이트 Referer가 붙으면 차단하므로 보내지 않음
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="aspect-[1.91/1] w-full bg-[var(--bg)] object-cover"
    />
  );
}
