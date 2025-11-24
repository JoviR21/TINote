import { GoQuestion } from "react-icons/go";

import Link from "next/link";

export default function News() {

    return (
        <article className="h-[52rem] overflow-auto backdrop-blur-md border border-white rounded-xl px-7 pt-10 pb-12 mt-0 md:mt-5 mx-4 md:mx-14">
            <h1 className="text-3xl md:text-6xl text-white font-semibold">What&apos;s New in Class</h1>
            <div className="tabs tabs-border mt-4">
                <input type="radio" name="my_tabs_2" className="tab" aria-label="All" defaultChecked />
                <div className="tab-content pt-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-7">
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-success font-semibold mb-2">Assignment</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">Teknologi informasi</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-warning font-semibold mb-2">Test</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">statistics</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-success font-semibold mb-2">Assignment</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">Teknologi informasi</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-warning font-semibold mb-2">Test</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">statistics</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-success font-semibold mb-2">Assignment</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">Teknologi informasi</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-success font-semibold mb-2">Assignment</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">Mobile Programming</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-info font-semibold mb-2">Event</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">IoT Workshop</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-info font-semibold mb-2">Event</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">IoT Workshop</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-info font-semibold mb-2">Event</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">IoT Workshop</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                    </div>
                </div>

                <input type="radio" name="my_tabs_2" className="tab" aria-label="Assignment" />
                <div className="tab-content pt-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-7">
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-success font-semibold mb-2">Assignment</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">Teknologi informasi</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-success font-semibold mb-2">Assignment</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">Teknologi informasi</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-success font-semibold mb-2">Assignment</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">Teknologi informasi</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-success font-semibold mb-2">Assignment</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">Mobile Programming</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>

                    </div>
                </div>

                <input type="radio" name="my_tabs_2" className="tab" aria-label="Test" />
                <div className="tab-content pt-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-7">
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-warning font-semibold mb-2">Test</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">statistics</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-warning font-semibold mb-2">Test</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">statistics</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                    </div>
                </div>

                <input type="radio" name="my_tabs_2" className="tab" aria-label="Event" />
                <div className="tab-content pt-7">
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-7">
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-info font-semibold mb-2">Event</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">IoT Workshop</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-info font-semibold mb-2">Event</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">IoT Workshop</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                        <div className="list-tabs backdrop-blur-lg w-full border rounded-md p-5 mb-3">
                            <div className="heading-list-tabs">
                                <div className="badge badge-dash badge-info font-semibold mb-2">Event</div>
                                <div className="flex">
                                    <h3 className="text-white text-xl font-medium">IoT Workshop</h3>
                                    <Link href="#" className="ms-auto hover:opacity-70 hover:-translate-y-1 transition-transform ease-in-out"><GoQuestion className="text-2xl" /></Link>
                                </div>
                                <div className="border mt-1 mb-2"></div>
                            </div>
                            <p className="text-white text-md">Lorem ipsum dolor sit amet consectetur adipisicing elit. Vero hic ea earum qui magnam? Ipsa officia eaque omnis exercitationem quibusdam.</p>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}