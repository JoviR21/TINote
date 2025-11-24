import Form from "@/components/Form";

export default function Notes() {

    return (
        <main className="min-h-screen mx4 md:mx-14">
            <div className="w-fit p-4">
                <h1 className="text-3xl md:text-6xl text-white font-semibold">Students Notes.</h1>
                <div className="border border-b-2 mt-1"></div>
            </div>
            <Form />    
        </main>
    )

}