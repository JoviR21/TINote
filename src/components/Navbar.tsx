import { HiBars3BottomRight } from "react-icons/hi2";
import { HiOutlineUserCircle } from "react-icons/hi2";
import Link from "next/link";

export default function Navbar() {

    return (
        <header className="mt-4 mx-4 md:mx-14">
            <nav className="navbar">
                <div className="flex-none">
                    <button className="btn btn-square bg-transparent border-none rounded-lg shadow-none ">
                        <div className="lg:tooltip lg:tooltip-right" data-tip="Account">
                            <Link href="#"><HiOutlineUserCircle className="text-2xl" /></Link> 
                        </div>
                    </button>
                </div>
                <div className="mx-auto">
                    <a className="text-2xl font-semibold">TINote</a>
                </div>
                <div className="flex-none">
                    <div className="drawer drawer-end">
                        <input id="right-sidebar" type="checkbox" className="drawer-toggle" />
                        <div className="drawer-content">
                            {/* Page content here */}
                            <label htmlFor="right-sidebar" className="drawer-button btn btn-square bg-transparent border-none rounded-lg shadow-none"><HiBars3BottomRight className="text-2xl" /></label>
                        </div>
                        <div className="drawer-side">
                            <label htmlFor="right-sidebar" aria-label="close sidebar" className="drawer-overlay"></label>
                            <ul className="menu gap-4 bg-transparent backdrop-blur-sm border rounded-lg text-base-content min-h-full w-1/4 p-4 pt-12">
                                {/* Sidebar content here */}
                                <li><Link href="/" className="text-4xl font-semibold hover:text-[#FFF] hover:underline underline-offset-4 ">Featured</Link></li>
                                <li><Link href="/notes" className="text-4xl font-semibold hover:text-[#FFF] hover:underline underline-offset-4 ">Notes</Link></li>
                                <li><Link href="#" className="text-4xl font-semibold hover:text-[#FFF] hover:underline underline-offset-4 ">Learning</Link></li>
                                <li><Link href="#" className="text-4xl font-semibold hover:text-[#FFF] hover:underline underline-offset-4 ">About</Link></li>
                                <li><Link href="#" className="text-4xl font-semibold hover:text-[#FFF] hover:underline underline-offset-4 ">Contact</Link></li>
                            </ul>
                        </div>
                    </div>
                </div>
            </nav>
        </header>
    )
}