'use client'

import HeroTitle from "../component/heroTitle"
import Input from "../component/input"

export default function Home() {
  return (
    <div className="font-sans">
      <div className="w-full h-72 flex items-center justify-center">
        <HeroTitle />
      </div>
        <Input/>
    </div>
  );
}
