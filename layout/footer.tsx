"use client"


export default function Footer() {

    return( 
        <div className="w-full h-76 bg-green-500 mt-10 rounded-t-2xl rounded-tr-4xl relative -z-20">
            <h1 className="text-white text-8xl font-extrabold absolute bottom-1 h-fit w-fit opacity-20 -z-10">Mint <br /> Frames</h1>
            <div className="grid-cols-2 grid p-10">
                <div className="text-center">
                    <h2 className="text-2xl text-center">Nav</h2>
                    <div>
                        <ul>
                            <li>Home</li>
                            <li>About</li>
                            <li>How to use</li>
                        </ul>
                    </div>
                </div>
                <div className="text-center">
                    <h2 className="text-2xl text-center">Contact</h2>
                    <ul>
                            <li>phone</li>
                            <li>email</li>
                        </ul>
                </div>

            </div>
        </div>
    )
}