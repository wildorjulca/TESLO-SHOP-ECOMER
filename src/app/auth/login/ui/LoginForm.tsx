'use client'

import { authenticate } from '@/actions/auth/login'
import clsx from 'clsx'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import React, { useActionState, useEffect } from 'react'
// import { useFormState } from 'react-dom'
import { BiErrorCircle } from 'react-icons/bi'

const LoginForm = () => {


    //  esti ya esta obsoleto fue reemplazo por useActiionState
    // const [state, dispatch] = useFormState(authenticate, undefined) 

    const router = useRouter()

    const [errorMessage, formAction, isPending] = useActionState(
        authenticate,
        undefined,
    );


    useEffect(() => {
        if (errorMessage === "Success") {
            router.replace("/")
        }
    }, [errorMessage])

    console.log({ errorMessage, isPending })


    return (
        <form action={formAction} className="flex flex-col">

            <label htmlFor="email">Correo electrónico</label>
            <input
                className="px-5 py-2 border bg-gray-200 rounded mb-5"
                type="email"
                name='email'
            />


            <label htmlFor="email">Contraseña</label>
            <input
                className="px-5 py-2 border bg-gray-200 rounded mb-5"
                type="password"
                name='password'
            />

            {errorMessage && (
                <>
                    <BiErrorCircle className="h-5 w-5 text-red-500" />
                    <p className="text-sm text-red-500">{errorMessage}</p>
                </>
            )}

            <button
                aria-disabled={isPending}
                className={
                    clsx({
                        "btn-primary": !isPending,
                        "btn-disabled": isPending
                    })
                }>
                {isPending ? "Loading..." : "Ingresar"}
            </button>


            {/* divisor l ine */}
            <div className="flex items-center my-5">
                <div className="flex-1 border-t border-gray-500"></div>
                <div className="px-2 text-gray-800">O</div>
                <div className="flex-1 border-t border-gray-500"></div>
            </div>

            <Link
                href="/auth/new-account"
                className="btn-secondary text-center">
                Crear una nueva cuenta
            </Link>

        </form>
    )
}

export default LoginForm