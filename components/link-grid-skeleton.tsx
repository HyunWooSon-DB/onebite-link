// 폴더 페이지를 불러오는 동안 보여줄 자리표시자
export default function LinkGridSkeleton() {
  return (
    <div aria-busy="true" aria-label="불러오는 중" className="animate-pulse">
      <div className="mb-7 h-[34px] w-32 rounded-[10px] bg-[var(--border)]" />
      <ul className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {Array.from({ length: 4 }, (_, i) => (
          <li
            key={i}
            className="overflow-hidden rounded-[16px] bg-[var(--card)] shadow-[var(--shadow-card)]"
          >
            <div className="aspect-[1.91/1] bg-[var(--border)]" />
            <div className="flex flex-col gap-2 p-5">
              <div className="h-4 w-3/4 rounded bg-[var(--border)]" />
              <div className="h-3 w-1/2 rounded bg-[var(--border)]" />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
