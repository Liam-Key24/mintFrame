'use client'

export default function Input() {
    return (
        <div className="w-full h-auto justify-center items-center flex">
            <div className="w-fit h-fit space-y-5">

                <input type="text" className="w-80 h-44 bg-amber-300 rounded-2xl" />

                <div className="flex justify-end">
                    <button type="submit" className="bg-green-800 p-2 rounded-full text-lg w-20 h-10" >Create</button>
                </div>
            </div>
        </div>
    )
}