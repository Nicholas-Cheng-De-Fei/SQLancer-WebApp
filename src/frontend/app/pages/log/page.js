'use client'

import Link from "next/link";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">

      <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
        <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
          <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-center">
            Logs page
          </h2>
          

          <div className="flex gap-4 items-center flex-col sm:flex-row">
            <Link
              className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-3 hover:bg-[#383838] dark:hover:bg-[#ccc] text-base sm:text-lg h-12 sm:h-14 px-6 sm:px-8"
              href="/pages/dashboard"
            >
              Back
            </Link>
            <Link
              className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-3 hover:bg-[#383838] dark:hover:bg-[#ccc] text-base sm:text-lg h-12 sm:h-14 px-6 sm:px-8"
              href="/pages/Sqlancer"
            >
              Sqlancer
            </Link>
            
          </div>
          <div className="table w-full mt-5 border">
          <div className="table-header-group ...">
              <div className="table-row font-bold">
                  <div className="table-cell text-left ">Name</div>
                  <div className="table-cell text-left ...">Coverage</div>
                  <div className="table-cell text-left ...">Count</div>
                  <div className="table-cell text-left ">Fixed</div>
                  <div className="table-cell text-left ...">Bisect</div>
                  <div className="table-cell text-left ...">Last</div>
              </div>
          </div>
          <div className="table-row-group border">
              <div className="table-row border">
                  <div className="table-cell ...">bug1</div>
                  <div className="table-cell ...">100%</div>
                  <div className="table-cell ...">1</div>
                  <div className="table-cell ...">True</div>
                  <div className="table-cell ...">100%</div>
                  <div className="table-cell ...">1</div>
              </div>
              <div className="table-row border">
                  <div className="table-cell ...">bug2</div>
                  <div className="table-cell ...">100%</div>
                  <div className="table-cell ...">1</div>
                  <div className="table-cell ...">False</div>
                  <div className="table-cell ...">100%</div>
                  <div className="table-cell ...">1</div>
              </div>
              </div>
          </div>
        </main>
        
      </div>
    </div>
      
  );
}
