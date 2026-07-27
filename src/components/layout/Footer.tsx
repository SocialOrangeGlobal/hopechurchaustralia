export function Footer() {
  return (
    <footer className="bg-[#111111] text-[#999999]">
      <div className="mx-auto max-w-[1200px] px-4 md:px-6 py-8 md:py-12 flex flex-col sm:flex-row justify-between items-center text-[12px] md:text-[13px] text-center sm:text-left gap-4 sm:gap-0">
        <p>Copyright &copy; {new Date().getFullYear()} HOPE CHURCH : Varsity Lakes, Gold Coast</p>
        <p>
          Inspiro Theme by WPZOOM
        </p>
      </div>
    </footer>
  );
}
