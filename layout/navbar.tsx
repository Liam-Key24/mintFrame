'use client'

import Link from 'next/link'
import { SparkleIcon, UserIcon } from '@phosphor-icons/react'

export default function Navbar() {
  return (
    <nav className="w-full h-auto flex justify-between items-center p-1 px-3 rounded-md bg-mint-green">
        <div className='w-full h-auto text-3xl font-bold flex items-center'>
      <Link href="/">MintFrame</Link>
        </div>

        <div className='w-full h-auto md:flex justify-center items-center space-x-2 hidden'>
            <Link href="/">Home</Link>
            <Link href="/">About</Link>
            <Link href="/">Contact</Link>
        </div>
        <div className='w-full h-auto flex justify-end items-center space-x-3'>
            <Link href="/" className='w-10 h-fit p-1 border-2 flex justify-center items-center rounded-full'><UserIcon size={20} /></Link>
            <Link href="/" className='w-20 h-fit p-1 bg-purple-500 rounded-full flex justify-center items-center space-x-2'><h1>Pro</h1><SparkleIcon size={20} /></Link>
        </div>
    </nav>
  );
}