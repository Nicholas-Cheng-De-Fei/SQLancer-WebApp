'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';

export default function Home() {
  const [cliOutput, setCliOutput] = useState(''); 
  const [isRunning, setIsRunning] = useState(false);


  const runCommand = () => {
    setCliOutput(`
$ echo "Hello, World!"
Hello, World!

$ ls
Desktop  Documents  Downloads  Pictures  Videos

## These are dummy lines
    `);
  };

  const stopCommand = () => {
    setCliOutput(`
$ Stopped! Press start to run again!
    `);
  };

  const handleToggle = () => {
    if (isRunning) {
      stopCommand(); // Stop the command if it's running
    } else {
      runCommand(); // Run the command if it's stopped
    }
    setIsRunning(!isRunning); // Toggle the state
  };

  useEffect(() => {
    if (isRunning) {
      runCommand();
    } else {
      stopCommand();
    }
  }, [isRunning]);

  return (
    <div className="min-h-screen flex flex-col">
      <nav className="flex justify-left gap-4 items-center p-4 bg-black text-white">
        <div className="text-lg font-bold">
          <Link href="/pages/dashboard">
            <Image
                src="/sqlancer_logo_logo_monocrom_neg.png"
                alt="SQLancer logo"
                width={60}
                height={38}
                className="text-white hover:scale-110"
            />
          </Link>
        </div>
        <div className="flex gap-4">
          <Link
            className="text-white hover:text-gray-400"
            href="/pages/Sqlancer"
          >
            Sqlancer
          </Link>
          <Link
            className="text-white hover:text-gray-400"
            href="/pages/log"
          >
            Check logs
          </Link>
        </div>
      </nav>
      <div className="grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20 font-[family-name:var(--font-geist-sans)]">
        <main className="flex flex-col gap-8 row-start-2 items-center sm:items-start">
          <h2 className="font-bold text-2xl sm:text-4xl md:text-5xl lg:text-6xl text-center">
            CLI page
          </h2>

          <div className="flex gap-4 items-center flex-col sm:flex-row">
            <div className="w-300 h-80 border-2 border-white rounded-lg flex gap-4 items-center flex-col">
              <a>Cli</a>

              {/* CLI Output Box */}
              <div className="w-full h-full bg-black text-white p-4 rounded-lg overflow-auto">
                <pre className="whitespace-pre-wrap break-words text-sm">
                  <code>{cliOutput}</code>
                </pre>
              </div>
            </div>
          </div>

          <div className="flex gap-4 flex-row">
            <button
              className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-3 hover:bg-[#383838] dark:hover:bg-[#ccc] text-base sm:text-lg h-12 sm:h-14 px-6 sm:px-8"
              onClick={handleToggle}
            >
              {isRunning ? 'Stop' : 'Start'}
            </button>
            <Link
              className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-3 hover:bg-[#383838] dark:hover:bg-[#ccc] text-base sm:text-lg h-12 sm:h-14 px-6 sm:px-8"
              href="/pages/Sqlancer"
            >
              Back
            </Link>
          </div>
        </main>
      </div>
    </div>
    
  );
}
