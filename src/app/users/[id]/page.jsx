import { getUserDetails } from '@/lib/data';
import React from 'react';

const UserDetailsPage = async({params}) => {
    const {id} = await params
    const user = await getUserDetails(id)
    console.log(user);
    return (
        <div>
            user
        </div>
    );
};

export default UserDetailsPage;