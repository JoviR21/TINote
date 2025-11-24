import { CiUser } from "react-icons/ci";
import { MdOutlineSubject } from "react-icons/md";
import { TbCategory } from "react-icons/tb";
import { MdOutlineClass } from "react-icons/md";

export default function Form() {

    return (
        <form action="#" className="w-full backdrop-blur-md border border-white rounded-xl px-7 pt-10 pb-12 mt-0 md:mt-12">
            <h3 className="flex text-xl md:text-3xl text-white font-medium">Share your Note 📒</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-14">
                <label className="w-full input bg-transparent focus:bg-transparent focus:outline-0 focus:border-b-4 border-b-4 border-b-[#fff] rounded-none mt-7">
                    <CiUser className="text-3xl" />
                    <input
                        type="text" 
                        placeholder="Username" 
                        className="ms-2"
                    />
                </label>
                <label className="w-full input bg-transparent focus:bg-transparent focus:outline-0 focus:border-b-4 border-b-4 border-b-[#fff] rounded-none mt-7">
                    <MdOutlineSubject className="text-3xl" />
                    <input
                        type="text" 
                        placeholder="Subject" 
                        className="ms-2"
                    />
                </label>
                <label className="w-full input bg-transparent focus:bg-transparent focus:outline-0 focus:border-b-4 border-b-4 border-b-[#fff] rounded-none mt-7">
                    <TbCategory className="text-3xl" />
                    <input
                        type="text" 
                        placeholder="Category" 
                        className="ms-2"
                    />
                </label>
                <label className="w-full input bg-transparent focus:bg-transparent focus:outline-0 focus:border-b-4 border-b-4 border-b-[#fff] rounded-none mt-7">
                    <MdOutlineClass className="text-3xl" />
                    <input
                        type="text" 
                        placeholder="Semester" 
                        className="ms-2"
                    />
                </label>
                <textarea className="w-full bg-transparent focus:bg-transparent focus:outline-2 focus:border-b-4 border-b-4 border-b-[#fff] rounded mt-7 textarea textarea-ghost col-span-2" placeholder="Descriptions"></textarea>
                <input type="file" className="w-full bg-transparent focus:bg-transparent focus:outline-2 focus:border-b-4 border-b-4 border-b-[#fff] rounded mt-7 textarea textarea-ghost col-span-2 file-input" />
            </div>
        </form>
    )
}