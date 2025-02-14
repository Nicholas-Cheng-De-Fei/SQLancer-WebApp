'use client';

import Image from "next/image";
import Link from "next/link";
import { useEffect } from "react";
import CircularProgress from '@mui/joy/CircularProgress';


export default function Home() {

  useEffect(() => {
    window.location.href = '/pages/dashboard';
  }, []);

  return (
    <div className="grid place-items-center h-screen">
      <CircularProgress 
        sx={{
          "--CircularProgress-size": "95px",
          "--CircularProgress-trackThickness": "12px",
          "--CircularProgress-progressThickness": "12px"
        }}
      />
    </div>
  )
}
