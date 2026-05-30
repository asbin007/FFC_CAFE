const MenuCardSkeleton = () => (
  <div className="bg-paper-100 rounded-3xl overflow-hidden border border-paper-200 animate-pulse">
    <div className="h-52 bg-paper-200" />
    <div className="p-5 space-y-3">
      <div className="h-4 bg-paper-200 rounded w-1/3" />
      <div className="h-6 bg-paper-200 rounded w-2/3" />
      <div className="h-4 bg-paper-200 rounded w-full" />
      <div className="flex justify-between items-center pt-2">
        <div className="h-6 bg-paper-200 rounded w-20" />
        <div className="h-9 bg-paper-200 rounded-full w-28" />
      </div>
    </div>
  </div>
);

export default MenuCardSkeleton;
