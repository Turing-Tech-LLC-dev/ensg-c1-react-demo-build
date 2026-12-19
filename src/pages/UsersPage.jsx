import { useState } from "react";
import Container from "../components/shared/Container";
import UserList from "../components/users/UserList";

function UsersPage() {
    const [limit, setLimit] = useState(12);
    
    const handleNextUsers = () => setLimit(prev => prev * 2);

    return (
        <>
            <section className="bg-white py-12">
                <Container styles="flex flex-col gap-8 items-center">
                    <div className="flex flex-col gap-2">
                        <h1 className="text-4xl font-bold">Users</h1>
                        <p>A list of users fetched from a public API</p>
                    </div>

                    <UserList limit={limit} />

                    <button onClick={handleNextUsers} className="bg-amber-300 cursor-pointer self-start mx-auto py-3 px-10 active:translate-y-2 transition-transform duration-200">View More</button>
                </Container>
            </section>
        </>
    )
}

export default UsersPage;