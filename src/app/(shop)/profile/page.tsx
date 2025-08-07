import React from 'react'
import { auth } from '../../../../auth.config'
import { redirect } from 'next/navigation'
import { Title } from '@/components'

const ProfilePage = async () => {

    const session = await auth()

    if (!session?.user) {
        redirect("/")
    }
    return (
        <div>
            <Title title='Perfill' />

            <pre>
                {JSON.stringify(session.user, null, 2)}
            </pre>

        </div>
    )
}

export default ProfilePage