import { getInitials } from "../../utils/getInitials";

function UserCard({firstName, lastName, email}) {
    const initials = getInitials(firstName, lastName);

    return (
        <div className="border border-black/10 py-10 px-4 lg:px-6 bg-white shadow-lg rounded-xl flex items-center gap-6">
            <span className="w-10 h-10 lg:w-12 lg:h-12 border border-black/5 rounded-full flex justify-center items-center text-lg capitalize font-bold bg-blue-100/60 text-primary">
                {initials}
            </span>

            <div>
                <h3 className="font-bold text-lg">{firstName} {lastName}</h3>
                <span className="text-black/50 font-medium text-xs">{email}</span>
            </div>
        </div>
    )
}

export default UserCard;