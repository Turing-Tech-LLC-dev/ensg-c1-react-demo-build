import { useFetchUsers } from "../../hooks/useFetchUsers";
import UserCard from "./UserCard";

function UserList({limit}) {
    const {isPending, isError, data, error} = useFetchUsers(limit);

    if (isPending) {
        return <p className="text-center font-bold text-3xl border py-10">Loading</p>
    }

    if (isError) {
        return <p className="text-red-400 font-bold text-3xl text-center">{error.message}</p>
    }

    return (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {
                data.map(user => (
                    <UserCard 
                        key={user.id}
                        firstName={user.firstName}
                        lastName={user.lastName}
                        email={user.email}
                    />
                ))
            }
        </div>
    )
}

export default UserList;