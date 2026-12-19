export async function fetchUsers(limit){
    try{
        const response = await fetch(`https://dummyjson.com/users?limit=${limit}&skip=10`);
        if (!response.ok) {
            throw new Error(`Unable to fetch users: status code - ${response.status}`);
        }

        const data = await response.json();
        return data.users;
    } catch(err) {
        console.error(err);
    }
}